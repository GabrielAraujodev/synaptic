import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { readFile, writeFile, unlink, readdir, mkdir, stat, rename } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { homedir } from "node:os";
import { createInterface } from "node:readline";
import { createReadStream } from "node:fs";

const DOCUMENTS_DIR = join(homedir(), "SynapticDocs");

async function ensureDir(dir) {
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
}

const server = new Server(
  { name: "document-manager-mcp", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

const DOCUMENT_EXTENSIONS = new Set([
  ".txt", ".md", ".doc", ".docx", ".pdf",
  ".csv", ".json", ".xml", ".html", ".log",
  ".xlsx", ".pptx"
]);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "create_document",
      description: "Cria um novo documento com conteúdo texto. Cria pastas automaticamente se o caminho incluir subdiretórios.",
      inputSchema: {
        type: "object",
        properties: {
          name: {
            type: "string",
            description: "Nome do arquivo com extensão (ex: relatorio.txt, contrato.md)"
          },
          content: {
            type: "string",
            description: "Conteúdo do documento"
          },
          folder: {
            type: "string",
            description: "Pasta dentro de SynapticDocs (ex: contratos, relatorios, reunioes). Opcional — se não informado, salva na raiz."
          }
        },
        required: ["name", "content"]
      }
    },
    {
      name: "read_document",
      description: "Lê o conteúdo de um documento existente.",
      inputSchema: {
        type: "object",
        properties: {
          path: {
            type: "string",
            description: "Caminho do arquivo relativo a SynapticDocs (ex: contratos/contrato.txt)"
          }
        },
        required: ["path"]
      }
    },
    {
      name: "list_documents",
      description: "Lista todos os documentos em uma pasta. Se não informar caminho, lista a raiz do SynapticDocs.",
      inputSchema: {
        type: "object",
        properties: {
          folder: {
            type: "string",
            description: "Pasta relativa a SynapticDocs (ex: contratos). Opcional."
          },
          pattern: {
            type: "string",
            description: "Filtro por extensão (ex: .txt, .md). Opcional."
          }
        }
      }
    },
    {
      name: "search_documents",
      description: "Busca texto dentro de documentos. Retorna os arquivos que contêm o termo e as linhas correspondentes.",
      inputSchema: {
        type: "object",
        properties: {
          term: {
            type: "string",
            description: "Termo ou frase para buscar"
          },
          folder: {
            type: "string",
            description: "Pasta específica para buscar. Opcional — busca em todos os documentos se não informado."
          },
          extensions: {
            type: "array",
            items: { type: "string" },
            description: "Extensões para filtrar (ex: ['.txt', '.md']). Opcional."
          }
        },
        required: ["term"]
      }
    },
    {
      name: "delete_document",
      description: "Move um documento para a lixeira (pasta _lixeira) em vez de excluir permanentemente.",
      inputSchema: {
        type: "object",
        properties: {
          path: {
            type: "string",
            description: "Caminho do arquivo relativo a SynapticDocs"
          }
        },
        required: ["path"]
      }
    },
    {
      name: "create_folder",
      description: "Cria uma nova pasta dentro de SynapticDocs.",
      inputSchema: {
        type: "object",
        properties: {
          name: {
            type: "string",
            description: "Nome da pasta"
          }
        },
        required: ["name"]
      }
    },
    {
      name: "document_stats",
      description: "Mostra estatísticas dos documentos: total de arquivos, tamanho total, tipos de arquivo, pastas.",
      inputSchema: {
        type: "object",
        properties: {
          folder: {
            type: "string",
            description: "Pasta específica para analisar. Opcional."
          }
        }
      }
    }
  ]
}));

async function searchInFile(filePath, term) {
  const results = [];
  const rl = createInterface({ input: createReadStream(filePath), crlfDelay: Infinity });
  let lineNum = 0;
  for await (const line of rl) {
    lineNum++;
    if (line.toLowerCase().includes(term.toLowerCase())) {
      results.push({ line: lineNum, text: line.trim().substring(0, 200) });
    }
  }
  return results;
}

async function walkDir(dir, extensions) {
  const files = [];
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = join(dir, entry.name);
      if (entry.isDirectory() && !entry.name.startsWith("_")) {
        files.push(...await walkDir(full, extensions));
      } else if (entry.isFile()) {
        const ext = extname(entry.name).toLowerCase();
        if (!extensions || extensions.length === 0 || extensions.includes(ext)) {
          files.push(full);
        }
      }
    }
  } catch { }
  return files;
}

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  await ensureDir(DOCUMENTS_DIR);

  switch (name) {
    case "create_document": {
      const { name: fileName, content, folder } = args;
      const targetDir = folder ? join(DOCUMENTS_DIR, folder) : DOCUMENTS_DIR;
      await ensureDir(targetDir);
      const filePath = join(targetDir, fileName);
      await writeFile(filePath, content, "utf-8");
      const relative = folder ? `${folder}/${fileName}` : fileName;
      return {
        content: [{ type: "text", text: `✅ Documento criado: ${relative} (${content.length} caracteres)` }]
      };
    }

    case "read_document": {
      const { path } = args;
      const filePath = join(DOCUMENTS_DIR, path);
      if (!existsSync(filePath)) {
        return { content: [{ type: "text", text: `❌ Arquivo não encontrado: ${path}` }], isError: true };
      }
      const content = await readFile(filePath, "utf-8");
      const statInfo = await stat(filePath);
      return {
        content: [{
          type: "text",
          text: `📄 ${basename(path)}\nTamanho: ${(statInfo.size / 1024).toFixed(1)} KB\nModificado: ${statInfo.mtime.toLocaleString("pt-BR")}\n\n${content}`
        }]
      };
    }

    case "list_documents": {
      const { folder, pattern } = args || {};
      const targetDir = folder ? join(DOCUMENTS_DIR, folder) : DOCUMENTS_DIR;
      if (!existsSync(targetDir)) {
        return { content: [{ type: "text", text: `📁 Pasta vazia ou não existe: ${folder || "raiz"}` }] };
      }
      const entries = await readdir(targetDir, { withFileTypes: true });
      const folders = entries.filter(e => e.isDirectory() && !e.name.startsWith("_")).map(e => e.name);
      const files = entries.filter(e => e.isFile()).map(e => e.name);
      const filtered = pattern
        ? files.filter(f => f.endsWith(pattern))
        : files;
      let result = `📁 **${folder || "SynapticDocs"}**`;
      if (folders.length > 0) {
        result += `\n\nPastas:\n${folders.map(f => `  📂 ${f}`).join("\n")}`;
      }
      if (filtered.length > 0) {
        result += `\n\nDocumentos (${filtered.length}):\n${filtered.map(f => `  📄 ${f}`).join("\n")}`;
      } else {
        result += "\n\nNenhum documento encontrado.";
      }
      return { content: [{ type: "text", text: result }] };
    }

    case "search_documents": {
      const { term, folder, extensions } = args;
      const searchDir = folder ? join(DOCUMENTS_DIR, folder) : DOCUMENTS_DIR;
      if (!existsSync(searchDir)) {
        return { content: [{ type: "text", text: `❌ Pasta não encontrada: ${folder || "raiz"}` }], isError: true };
      }
      const files = await walkDir(searchDir, extensions);
      let results = [];
      for (const file of files) {
        const matches = await searchInFile(file, term);
        if (matches.length > 0) {
          const relative = file.replace(DOCUMENTS_DIR + "\\", "").replace(DOCUMENTS_DIR + "/", "");
          results.push({ file: relative, matches });
        }
      }
      if (results.length === 0) {
        return { content: [{ type: "text", text: `🔍 Nenhum resultado para "${term}"` }] };
      }
      let text = `🔍 Resultados para "${term}" (${results.length} arquivos):\n\n`;
      for (const r of results) {
        text += `📄 ${r.file}\n`;
        for (const m of r.matches.slice(0, 5)) {
          text += `   Linha ${m.line}: ${m.text}\n`;
        }
        if (r.matches.length > 5) text += `   ... +${r.matches.length - 5} ocorrências\n`;
        text += "\n";
      }
      return { content: [{ type: "text", text }] };
    }

    case "delete_document": {
      const { path } = args;
      const filePath = join(DOCUMENTS_DIR, path);
      if (!existsSync(filePath)) {
        return { content: [{ type: "text", text: `❌ Arquivo não encontrado: ${path}` }], isError: true };
      }
      const lixeira = join(DOCUMENTS_DIR, "_lixeira");
      await ensureDir(lixeira);
      const dest = join(lixeira, basename(path) + "_" + Date.now());
      await rename(filePath, dest);
      return { content: [{ type: "text", text: `🗑️ Documento movido para lixeira: ${path}` }] };
    }

    case "create_folder": {
      const { name: folderName } = args;
      const dir = join(DOCUMENTS_DIR, folderName);
      if (existsSync(dir)) {
        return { content: [{ type: "text", text: `ℹ️ Pasta já existe: ${folderName}` }] };
      }
      await mkdir(dir, { recursive: true });
      return { content: [{ type: "text", text: `📂 Pasta criada: ${folderName}` }] };
    }

    case "document_stats": {
      const { folder } = args || {};
      const targetDir = folder ? join(DOCUMENTS_DIR, folder) : DOCUMENTS_DIR;
      if (!existsSync(targetDir)) {
        return { content: [{ type: "text", text: `❌ Pasta não encontrada` }], isError: true };
      }
      const files = await walkDir(targetDir);
      let totalSize = 0;
      const extCount = {};
      for (const f of files) {
        const s = await stat(f);
        totalSize += s.size;
        const ext = extname(f).toLowerCase() || "(sem extensão)";
        extCount[ext] = (extCount[ext] || 0) + 1;
      }
      const folderName = folder || "SynapticDocs";
      let text = `📊 **Estatísticas — ${folderName}**\n\n`;
      text += `Total de documentos: ${files.length}\n`;
      text += `Tamanho total: ${(totalSize / 1024 / 1024).toFixed(2)} MB\n\n`;
      if (Object.keys(extCount).length > 0) {
        text += `Por tipo:\n`;
        for (const [ext, count] of Object.entries(extCount).sort((a, b) => b[1] - a[1])) {
          text += `  ${ext}: ${count} arquivos\n`;
        }
      }
      return { content: [{ type: "text", text }] };
    }

    default:
      return { content: [{ type: "text", text: `❌ Ferramenta desconhecida: ${name}` }], isError: true };
  }
});

async function main() {
  await ensureDir(DOCUMENTS_DIR);
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(`📁 Document Manager MCP rodando — documentos em: ${DOCUMENTS_DIR}`);
}

main().catch((err) => {
  console.error("Erro no MCP server:", err);
  process.exit(1);
});
