import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

const DATA_DIR = join(homedir(), "SynapticData");
const HEADERS_FILE = join(DATA_DIR, "_headers.json");

async function ensureDir(dir) {
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
}

async function loadHeaders() {
  await ensureDir(DATA_DIR);
  if (!existsSync(HEADERS_FILE)) {
    await writeFile(HEADERS_FILE, "{}", "utf-8");
  }
  try {
    return JSON.parse(await readFile(HEADERS_FILE, "utf-8"));
  } catch {
    return {};
  }
}

async function saveHeaders(headers) {
  await ensureDir(DATA_DIR);
  await writeFile(HEADERS_FILE, JSON.stringify(headers, null, 2), "utf-8");
}

function parseCSV(text) {
  const lines = text.trim().split("\n");
  if (lines.length === 0) return { headers: [], rows: [] };
  const headers = lines[0].split(",").map(h => h.trim());
  const rows = lines.slice(1).map(line => {
    const vals = line.split(",").map(v => v.trim());
    const row = {};
    headers.forEach((h, i) => { row[h] = vals[i] || ""; });
    return row;
  });
  return { headers, rows };
}

function toCSV(headers, rows) {
  const header = headers.join(",");
  const data = rows.map(r => headers.map(h => r[h] ?? "").join(","));
  return [header, ...data].join("\n");
}

const server = new Server(
  { name: "spreadsheet-manager-mcp", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "create_table",
      description: "Cria uma nova planilha CSV com cabeçalhos definidos.",
      inputSchema: {
        type: "object",
        properties: {
          name: { type: "string", description: "Nome da planilha (sem extensão)" },
          headers: { type: "array", items: { type: "string" }, description: "Nomes das colunas" },
          folder: { type: "string", description: "Pasta para organizar (opcional)" }
        },
        required: ["name", "headers"]
      }
    },
    {
      name: "insert_row",
      description: "Insere uma ou mais linhas em uma planilha.",
      inputSchema: {
        type: "object",
        properties: {
          table: { type: "string", description: "Nome da planilha (sem extensão)" },
          rows: { type: "array", items: { type: "object" }, description: "Array de objetos com coluna:valor" },
          folder: { type: "string", description: "Pasta onde está a planilha" }
        },
        required: ["table", "rows"]
      }
    },
    {
      name: "query_table",
      description: "Consulta dados de uma planilha com filtro, ordenação e limite.",
      inputSchema: {
        type: "object",
        properties: {
          table: { type: "string", description: "Nome da planilha (sem extensão)" },
          folder: { type: "string", description: "Pasta onde está a planilha" },
          filter: { type: "object", description: "Filtro: { coluna: valor } — retorna linhas onde coluna = valor" },
          sort: { type: "string", description: "Ordenar por coluna" },
          order: { type: "string", enum: ["asc", "desc"], description: "Ordem: asc ou desc" },
          limit: { type: "number", description: "Máximo de linhas para retornar" }
        },
        required: ["table"]
      }
    },
    {
      name: "list_tables",
      description: "Lista todas as planilhas disponíveis.",
      inputSchema: {
        type: "object",
        properties: {
          folder: { type: "string", description: "Pasta específica (opcional)" }
        }
      }
    },
    {
      name: "table_stats",
      description: "Mostra estatísticas de uma planilha: linhas, colunas, valores nulos.",
      inputSchema: {
        type: "object",
        properties: {
          table: { type: "string", description: "Nome da planilha" },
          folder: { type: "string", description: "Pasta" }
        },
        required: ["table"]
      }
    },
    {
      name: "update_row",
      description: "Atualiza linhas que correspondem a um filtro.",
      inputSchema: {
        type: "object",
        properties: {
          table: { type: "string", description: "Nome da planilha" },
          folder: { type: "string", description: "Pasta" },
          filter: { type: "object", description: "Filtro para encontrar as linhas { coluna: valor }" },
          values: { type: "object", description: "Novos valores { coluna: novo_valor }" }
        },
        required: ["table", "filter", "values"]
      }
    },
    {
      name: "delete_rows",
      description: "Remove linhas que correspondem a um filtro.",
      inputSchema: {
        type: "object",
        properties: {
          table: { type: "string", description: "Nome da planilha" },
          folder: { type: "string", description: "Pasta" },
          filter: { type: "object", description: "Filtro para encontrar as linhas a remover" }
        },
        required: ["table", "filter"]
      }
    },
    {
      name: "aggregate",
      description: "Calcula soma, média, mínimo, máximo de uma coluna numérica.",
      inputSchema: {
        type: "object",
        properties: {
          table: { type: "string", description: "Nome da planilha" },
          folder: { type: "string", description: "Pasta" },
          column: { type: "string", description: "Coluna para agregar" },
          operation: { type: "string", enum: ["sum", "avg", "min", "max", "count"], description: "Operação" },
          group_by: { type: "string", description: "Coluna para agrupar (opcional)" }
        },
        required: ["table", "column", "operation"]
      }
    }
  ]
}));

function getTablePath(name, folder) {
  const dir = folder ? join(DATA_DIR, folder) : DATA_DIR;
  return { dir, path: join(dir, `${name}.csv`) };
}

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  await ensureDir(DATA_DIR);

  switch (name) {
    case "create_table": {
      const { name: tableName, headers, folder } = args;
      const { dir, path } = getTablePath(tableName, folder);
      await ensureDir(dir);
      if (existsSync(path)) {
        return { content: [{ type: "text", text: `ℹ️ Planilha "${tableName}" já existe. Use insert_row para adicionar dados.` }] };
      }
      await writeFile(path, headers.join(",") + "\n", "utf-8");
      const store = await loadHeaders();
      if (!store[folder || "_root"]) store[folder || "_root"] = [];
      store[folder || "_root"].push(tableName);
      await saveHeaders(store);
      return { content: [{ type: "text", text: `✅ Planilha "${tableName}" criada com colunas: ${headers.join(", ")}` }] };
    }

    case "insert_row": {
      const { table, rows, folder } = args;
      const { path } = getTablePath(table, folder);
      if (!existsSync(path)) {
        return { content: [{ type: "text", text: `❌ Planilha "${table}" não encontrada` }], isError: true };
      }
      const { headers } = parseCSV(await readFile(path, "utf-8"));
      for (const row of rows) {
        for (const h of headers) {
          if (row[h] === undefined) row[h] = "";
        }
      }
      const existing = parseCSV(await readFile(path, "utf-8"));
      existing.rows.push(...rows);
      await writeFile(path, toCSV(headers, existing.rows), "utf-8");
      return { content: [{ type: "text", text: `✅ ${rows.length} linha(s) adicionada(s) em "${table}" (total: ${existing.rows.length})` }] };
    }

    case "query_table": {
      const { table, folder, filter, sort, order, limit } = args;
      const { path } = getTablePath(table, folder);
      if (!existsSync(path)) {
        return { content: [{ type: "text", text: `❌ Planilha "${table}" não encontrada` }], isError: true };
      }
      const { headers, rows } = parseCSV(await readFile(path, "utf-8"));
      let result = [...rows];
      if (filter) {
        result = result.filter(r => Object.entries(filter).every(([k, v]) => r[k] === v));
      }
      if (sort) {
        result.sort((a, b) => {
          const va = a[sort] || "", vb = b[sort] || "";
          return order === "desc" ? vb.localeCompare(va) : va.localeCompare(vb);
        });
      }
      if (limit) result = result.slice(0, limit);
      const text = [
        `📊 **${table}** — ${result.length} registro(s)`,
        `Colunas: ${headers.join(", ")}`,
        "",
        ...result.map((r, i) => `${i + 1}. ${headers.map(h => `${h}: ${r[h]}`).join(" | ")}`)
      ].join("\n");
      return { content: [{ type: "text", text }] };
    }

    case "list_tables": {
      const { folder } = args || {};
      const dir = folder ? join(DATA_DIR, folder) : DATA_DIR;
      if (!existsSync(dir)) {
        return { content: [{ type: "text", text: folder ? `📁 Pasta "${folder}" vazia` : "📁 Nenhuma planilha ainda" }] };
      }
      const files = (await readdir(dir)).filter(f => f.endsWith(".csv")).map(f => f.replace(".csv", ""));
      if (files.length === 0) {
        return { content: [{ type: "text", text: "📁 Nenhuma planilha encontrada" }] };
      }
      let text = `📁 **${folder || "SynapticData"}**\n\n`;
      for (const f of files) {
        const { rows } = parseCSV(await readFile(join(dir, `${f}.csv`), "utf-8"));
        text += `📊 ${f} — ${rows.length} registros\n`;
      }
      return { content: [{ type: "text", text }] };
    }

    case "table_stats": {
      const { table, folder } = args;
      const { path } = getTablePath(table, folder);
      if (!existsSync(path)) {
        return { content: [{ type: "text", text: `❌ Planilha "${table}" não encontrada` }], isError: true };
      }
      const { headers, rows } = parseCSV(await readFile(path, "utf-8"));
      let text = `📊 **${table}**\n\n`;
      text += `Linhas: ${rows.length}\n`;
      text += `Colunas: ${headers.length}\n\n`;
      for (const h of headers) {
        const filled = rows.filter(r => r[h] !== "").length;
        const numeric = rows.filter(r => r[h] !== "" && !isNaN(Number(r[h]))).length;
        text += `  ${h}: ${filled}/${rows.length} preenchidos`;
        if (numeric > 0) text += ` (${numeric} numéricos)`;
        text += "\n";
      }
      return { content: [{ type: "text", text }] };
    }

    case "update_row": {
      const { table, folder, filter, values } = args;
      const { path } = getTablePath(table, folder);
      if (!existsSync(path)) {
        return { content: [{ type: "text", text: `❌ Planilha "${table}" não encontrada` }], isError: true };
      }
      const { headers, rows } = parseCSV(await readFile(path, "utf-8"));
      let count = 0;
      for (const row of rows) {
        if (Object.entries(filter).every(([k, v]) => row[k] === v)) {
          Object.assign(row, values);
          count++;
        }
      }
      await writeFile(path, toCSV(headers, rows), "utf-8");
      return { content: [{ type: "text", text: `✅ ${count} linha(s) atualizada(s) em "${table}"` }] };
    }

    case "delete_rows": {
      const { table, folder, filter } = args;
      const { path } = getTablePath(table, folder);
      if (!existsSync(path)) {
        return { content: [{ type: "text", text: `❌ Planilha "${table}" não encontrada` }], isError: true };
      }
      const { headers, rows } = parseCSV(await readFile(path, "utf-8"));
      const before = rows.length;
      const remaining = rows.filter(r => !Object.entries(filter).every(([k, v]) => r[k] === v));
      await writeFile(path, toCSV(headers, remaining), "utf-8");
      return { content: [{ type: "text", text: `✅ ${before - remaining.length} linha(s) removida(s) de "${table}" (restam: ${remaining.length})` }] };
    }

    case "aggregate": {
      const { table, folder, column, operation, group_by } = args;
      const { path } = getTablePath(table, folder);
      if (!existsSync(path)) {
        return { content: [{ type: "text", text: `❌ Planilha "${table}" não encontrada` }], isError: true };
      }
      const { rows } = parseCSV(await readFile(path, "utf-8"));
      const valid = rows.filter(r => r[column] !== "" && !isNaN(Number(r[column]))).map(r => Number(r[column]));
      if (valid.length === 0) {
        return { content: [{ type: "text", text: `❌ Nenhum valor numérico na coluna "${column}"` }], isError: true };
      }
      const ops = {
        sum: valid.reduce((a, b) => a + b, 0),
        avg: valid.reduce((a, b) => a + b, 0) / valid.length,
        min: Math.min(...valid),
        max: Math.max(...valid),
        count: valid.length
      };
      let text = `📊 **${table}** — ${operation} de "${column}": **${ops[operation].toFixed(2)}**\n`;
      if (group_by) {
        const groups = {};
        for (const r of rows) {
          const g = r[group_by] || "(vazio)";
          if (!groups[g]) groups[g] = [];
          const v = Number(r[column]);
          if (!isNaN(v)) groups[g].push(v);
        }
        text += `\nPor "${group_by}":\n`;
        for (const [g, vals] of Object.entries(groups)) {
          const res = ops[operation] === "count" ? vals.length : vals.reduce((a, b) => a + b, 0) / (operation === "sum" ? 1 : vals.length);
          text += `  ${g}: ${res.toFixed(2)}\n`;
        }
      }
      return { content: [{ type: "text", text }] };
    }

    default:
      return { content: [{ type: "text", text: `❌ Ferramenta desconhecida: ${name}` }], isError: true };
  }
});

async function main() {
  await ensureDir(DATA_DIR);
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(`📊 Spreadsheet Manager MCP rodando — dados em: ${DATA_DIR}`);
}

main().catch((err) => {
  console.error("Erro:", err);
  process.exit(1);
});
