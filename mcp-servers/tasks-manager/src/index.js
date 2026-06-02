import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

const TASKS_FILE = join(homedir(), "SynapticTasks", "tasks.json");
const PROJECTS_FILE = join(homedir(), "SynapticTasks", "projects.json");
const TASKS_DIR = join(homedir(), "SynapticTasks");

async function ensureDir(dir) {
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
}

async function loadJSON(file, fallback) {
  await ensureDir(TASKS_DIR);
  if (!existsSync(file)) {
    await writeFile(file, JSON.stringify(fallback, null, 2), "utf-8");
    return fallback;
  }
  try {
    return JSON.parse(await readFile(file, "utf-8"));
  } catch {
    return fallback;
  }
}

async function saveJSON(file, data) {
  await ensureDir(TASKS_DIR);
  await writeFile(file, JSON.stringify(data, null, 2), "utf-8");
}

const server = new Server(
  { name: "tasks-manager-mcp", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "create_project",
      description: "Cria um novo projeto para agrupar tarefas.",
      inputSchema: {
        type: "object",
        properties: {
          name: { type: "string", description: "Nome do projeto" },
          description: { type: "string", description: "Descrição do projeto" }
        },
        required: ["name"]
      }
    },
    {
      name: "list_projects",
      description: "Lista todos os projetos com progresso.",
      inputSchema: {
        type: "object",
        properties: {}
      }
    },
    {
      name: "add_task",
      description: "Adiciona uma nova tarefa a um projeto.",
      inputSchema: {
        type: "object",
        properties: {
          project: { type: "string", description: "Nome do projeto" },
          title: { type: "string", description: "Título da tarefa" },
          description: { type: "string", description: "Descrição detalhada" },
          priority: { type: "string", enum: ["alta", "media", "baixa"], description: "Prioridade" },
          assignee: { type: "string", description: "Responsável" },
          due_date: { type: "string", description: "Prazo (formato: DD/MM/AAAA)" }
        },
        required: ["project", "title"]
      }
    },
    {
      name: "list_tasks",
      description: "Lista tarefas de um projeto com filtros opcionais.",
      inputSchema: {
        type: "object",
        properties: {
          project: { type: "string", description: "Nome do projeto" },
          status: { type: "string", enum: ["pendente", "em_andamento", "concluida", "cancelada"], description: "Filtrar por status" },
          priority: { type: "string", enum: ["alta", "media", "baixa"], description: "Filtrar por prioridade" },
          assignee: { type: "string", description: "Filtrar por responsável" }
        },
        required: ["project"]
      }
    },
    {
      name: "update_task_status",
      description: "Atualiza o status de uma tarefa.",
      inputSchema: {
        type: "object",
        properties: {
          project: { type: "string", description: "Nome do projeto" },
          task_id: { type: "number", description: "ID numérico da tarefa" },
          status: { type: "string", enum: ["pendente", "em_andamento", "concluida", "cancelada"], description: "Novo status" }
        },
        required: ["project", "task_id", "status"]
      }
    },
    {
      name: "board_view",
      description: "Mostra o quadro Kanban do projeto (colunas por status).",
      inputSchema: {
        type: "object",
        properties: {
          project: { type: "string", description: "Nome do projeto" }
        },
        required: ["project"]
      }
    },
    {
      name: "task_report",
      description: "Gera relatório de progresso do projeto.",
      inputSchema: {
        type: "object",
        properties: {
          project: { type: "string", description: "Nome do projeto" }
        },
        required: ["project"]
      }
    },
    {
      name: "delete_task",
      description: "Remove uma tarefa.",
      inputSchema: {
        type: "object",
        properties: {
          project: { type: "string", description: "Nome do projeto" },
          task_id: { type: "number", description: "ID da tarefa" }
        },
        required: ["project", "task_id"]
      }
    }
  ]
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  await ensureDir(TASKS_DIR);

  switch (name) {
    case "create_project": {
      const projects = await loadJSON(PROJECTS_FILE, []);
      if (projects.find(p => p.name === args.name)) {
        return { content: [{ type: "text", text: `ℹ️ Projeto "${args.name}" já existe.` }] };
      }
      projects.push({ name: args.name, description: args.description || "", created: new Date().toISOString() });
      await saveJSON(PROJECTS_FILE, projects);
      await saveJSON(join(TASKS_DIR, `${args.name}.json`), []);
      return { content: [{ type: "text", text: `✅ Projeto "${args.name}" criado!` }] };
    }

    case "list_projects": {
      const projects = await loadJSON(PROJECTS_FILE, []);
      if (projects.length === 0) {
        return { content: [{ type: "text", text: "📋 Nenhum projeto ainda. Crie um com create_project." }] };
      }
      let text = "📋 **Projetos**\n\n";
      for (const p of projects) {
        const tasks = await loadJSON(join(TASKS_DIR, `${p.name}.json`), []);
        const total = tasks.length;
        const done = tasks.filter(t => t.status === "concluida").length;
        const pct = total > 0 ? Math.round(done / total * 100) : 0;
        text += `📁 **${p.name}** — ${pct}% concluído (${done}/${total})\n`;
        if (p.description) text += `   ${p.description}\n`;
        text += "\n";
      }
      return { content: [{ type: "text", text }] };
    }

    case "add_task": {
      const { project, title, description, priority, assignee, due_date } = args;
      const projects = await loadJSON(PROJECTS_FILE, []);
      if (!projects.find(p => p.name === project)) {
        return { content: [{ type: "text", text: `❌ Projeto "${project}" não encontrado` }], isError: true };
      }
      const tasks = await loadJSON(join(TASKS_DIR, `${project}.json`), []);
      const id = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
      tasks.push({
        id,
        title,
        description: description || "",
        priority: priority || "media",
        status: "pendente",
        assignee: assignee || "",
        due_date: due_date || "",
        created: new Date().toISOString()
      });
      await saveJSON(join(TASKS_DIR, `${project}.json`), tasks);
      const priorityIcon = { alta: "🔴", media: "🟡", baixa: "🔵" };
      return { content: [{ type: "text", text: `✅ Tarefa #${id} adicionada: ${priorityIcon[priority || "media"]} ${title}` }] };
    }

    case "list_tasks": {
      const { project, status, priority, assignee } = args;
      const tasks = await loadJSON(join(TASKS_DIR, `${project}.json`), []);
      if (tasks.length === 0) {
        return { content: [{ type: "text", text: `📋 Nenhuma tarefa em "${project}"` }] };
      }
      let filtered = [...tasks];
      if (status) filtered = filtered.filter(t => t.status === status);
      if (priority) filtered = filtered.filter(t => t.priority === priority);
      if (assignee) filtered = filtered.filter(t => t.assignee === assignee);
      const statusIcon = { pendente: "⏳", em_andamento: "🔄", concluida: "✅", cancelada: "❌" };
      const priorityIcon = { alta: "🔴", media: "🟡", baixa: "🔵" };
      let text = `📋 **${project}** — ${filtered.length} tarefa(s)\n\n`;
      for (const t of filtered) {
        text += `#${t.id} ${statusIcon[t.status]} ${priorityIcon[t.priority]} **${t.title}**\n`;
        if (t.description) text += `   ${t.description}\n`;
        if (t.assignee) text += `   👤 ${t.assignee}`;
        if (t.due_date) text += ` | 📅 ${t.due_date}`;
        text += "\n\n";
      }
      return { content: [{ type: "text", text }] };
    }

    case "update_task_status": {
      const { project, task_id, status } = args;
      const tasks = await loadJSON(join(TASKS_DIR, `${project}.json`), []);
      const task = tasks.find(t => t.id === task_id);
      if (!task) {
        return { content: [{ type: "text", text: `❌ Tarefa #${task_id} não encontrada` }], isError: true };
      }
      const oldStatus = task.status;
      task.status = status;
      await saveJSON(join(TASKS_DIR, `${project}.json`), tasks);
      return { content: [{ type: "text", text: `✅ Tarefa #${task_id} "${task.title}": ${oldStatus} → ${status}` }] };
    }

    case "board_view": {
      const { project } = args;
      const tasks = await loadJSON(join(TASKS_DIR, `${project}.json`), []);
      const columns = { pendente: [], em_andamento: [], concluida: [], cancelada: [] };
      for (const t of tasks) {
        if (columns[t.status]) columns[t.status].push(t);
      }
      const priorityIcon = { alta: "🔴", media: "🟡", baixa: "🔵" };
      let text = `📋 **Kanban — ${project}**\n\n`;
      for (const [col, items] of Object.entries(columns)) {
        const colName = { pendente: "📥 Pendente", em_andamento: "🔄 Em Andamento", concluida: "✅ Concluída", cancelada: "❌ Cancelada" };
        text += `┌─ ${colName[col]} (${items.length}) ─────────────\n`;
        if (items.length === 0) {
          text += "│  (vazio)\n";
        } else {
          for (const t of items) {
            text += `│ #${t.id} ${priorityIcon[t.priority]} ${t.title}\n`;
            if (t.assignee) text += `│    👤 ${t.assignee}\n`;
          }
        }
        text += "└──────────────────────────\n\n";
      }
      return { content: [{ type: "text", text }] };
    }

    case "task_report": {
      const { project } = args;
      const tasks = await loadJSON(join(TASKS_DIR, `${project}.json`), []);
      const projects = await loadJSON(PROJECTS_FILE, []);
      const proj = projects.find(p => p.name === project);
      if (!proj) {
        return { content: [{ type: "text", text: `❌ Projeto "${project}" não encontrado` }], isError: true };
      }
      const total = tasks.length;
      const done = tasks.filter(t => t.status === "concluida").length;
      const progress = total > 0 ? Math.round(done / total * 100) : 0;
      const overdue = tasks.filter(t => t.status !== "concluida" && t.status !== "cancelada" && t.due_date).length;
      let text = `📊 **Relatório — ${project}**\n\n`;
      text += `${proj.description ? proj.description + "\n\n" : ""}`;
      text += `**Progresso:** ${progress}% (${done}/${total})\n`;
      text += `**Status:**\n`;
      text += `  ⏳ Pendente: ${tasks.filter(t => t.status === "pendente").length}\n`;
      text += `  🔄 Em andamento: ${tasks.filter(t => t.status === "em_andamento").length}\n`;
      text += `  ✅ Concluída: ${done}\n`;
      text += `  ❌ Cancelada: ${tasks.filter(t => t.status === "cancelada").length}\n\n`;
      if (overdue > 0) text += `⚠️ ${overdue} tarefa(s) com prazo não concluídas\n`;
      const byPriority = { alta: tasks.filter(t => t.priority === "alta" && t.status !== "concluida").length, media: 0, baixa: 0 };
      text += `\n🔴 Pendentes por prioridade: Alta ${byPriority.alta}\n`;
      return { content: [{ type: "text", text }] };
    }

    case "delete_task": {
      const { project, task_id } = args;
      const tasks = await loadJSON(join(TASKS_DIR, `${project}.json`), []);
      const idx = tasks.findIndex(t => t.id === task_id);
      if (idx === -1) {
        return { content: [{ type: "text", text: `❌ Tarefa #${task_id} não encontrada` }], isError: true };
      }
      const removed = tasks.splice(idx, 1)[0];
      await saveJSON(join(TASKS_DIR, `${project}.json`), tasks);
      return { content: [{ type: "text", text: `🗑️ Tarefa #${task_id} "${removed.title}" removida` }] };
    }

    default:
      return { content: [{ type: "text", text: `❌ Ferramenta desconhecida: ${name}` }], isError: true };
  }
});

async function main() {
  await ensureDir(TASKS_DIR);
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(`📋 Tasks Manager MCP rodando — dados em: ${TASKS_DIR}`);
}

main().catch((err) => {
  console.error("Erro:", err);
  process.exit(1);
});
