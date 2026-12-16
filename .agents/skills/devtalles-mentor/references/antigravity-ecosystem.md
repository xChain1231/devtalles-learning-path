# Referencia del Ecosistema Antigravity & Agent Skills

Compendio verificado de las 4 fuentes oficiales integradas en este workspace:
1. `https://agentskills.io/skill-creation/best-practices`
2. `https://antigravity.google/docs/learn/`
3. `https://antigravity.google/docs/customization-discovery/`
4. `https://antigravity.google/docs/commands/learn/`

---

## 1. Agent Skills — Best Practices (`agentskills.io`)

### Principios de Diseño
- **Ancladas en experiencia real:** Extraer skills de tareas reales exitosas y artefactos concretos del proyecto (nunca instrucciones genéricas vagas).
- **Concisión y presupuesto de contexto:** Cada token de un `SKILL.md` activado compite con la conversación. Asumir la inteligencia base del modelo y documentar solo contexto especializado, reglas del dominio y procedimientos reales.

### Modelo de Progressive Disclosure (3 Capas)
1. **Discovery (Arranque):** El agente carga únicamente `name` y `description` (~30–50 tokens por skill).
2. **Activation (Disparo):** Cuando la tarea coincide con la descripción, el agente lee el cuerpo completo de `SKILL.md` (idealmente `< 500` líneas).
3. **Execution (Bajo demanda):** Documentación profunda en `references/` y scripts ejecutables deterministas en `scripts/` se cargan o ejecutan solo cuando el paso concreto lo exige.

### Reglas del Frontmatter YAML (`SKILL.md`)
- **`name` (obligatorio):** 1–64 caracteres, solo `a-z`, `0-9` y `-`. Debe coincidir con el nombre de su carpeta.
- **`description` (obligatorio):** Máximo 1,024 caracteres. Usar estilo **imperativo** (*"Usa esta skill cuando..."*) e incluir **negative triggers** (*"No usar para..."*) para evitar falsos positivos.
- **Opcionales:** `license`, `compatibility`, `metadata`, `allowed-tools`.

---

## 2. Antigravity Customization Discovery (`antigravity.google/docs/customization-discovery/`)

### Alcances (Scopes)
- **Workspace (Proyecto):** `.agents/` (o `.agent/`, `_agents/`, `_agent/`) + `AGENTS.md` / `GEMINI.md` en raíz. Ideal para compartir y versionar con el proyecto.
- **Personal (Global):** `~/.gemini/config/`, `~/.gemini/AGENTS.md`, `~/.gemini/GEMINI.md` y `~/.agents/skills/` (ruta multi-herramienta). Aplica a todos los proyectos de tu máquina.

### Layout Estándar (Workspace o Personal)
| Tipo | Ruta dentro de `.agents/` o `~/.gemini/config/` |
| :--- | :--- |
| **Rules** | `rules/*.md`, `AGENTS.md`, `GEMINI.md` |
| **Skills** | `skills/<name>/SKILL.md` o `skills/<package>/<version>/SKILL.md` |
| **Custom Agents** | `agents/<name>.md` o `agents/<name>/agent.md` |
| **Plugins** | `plugins/<plugin-folder>/` |
| **Hooks** | `hooks.json` |
| **MCP Servers** | `mcp_config.json` |

### Orden de Precedencia (5 Niveles, de Mayor a Menor)
1. **Workspace Project:** Descubrimiento jerárquico desde el directorio actual hacia la raíz del repositorio.
2. **Workspace Declared Configurations:** Manifiestos explícitos `.agents/skills.json` o `.agents/plugins.json`.
3. **Global Discovery:** `~/.gemini/config/` y `~/.agents/skills/`.
4. **Built-in Customizations:** Skills nativas integradas en Antigravity.
5. **Global Declared Configurations:** Manifiestos JSON globales.

*(Incluye deduplicación automática por ruta resuelta para evitar inyectar una misma regla dos veces).*

---

## 3. Antigravity Learn — Módulos Principales (`antigravity.google/docs/learn/`)

1. **Mental Models & Prompting:**
   - Pasar de instrucciones vagas (*"arregla esto"*) a especificaciones concretas, acotadas y verificables.
2. **Layered Instructions:**
   - Ubicar cada instrucción en su capa correcta: *Workspace Rules* (`AGENTS.md` / `.agents/rules/`), *Global Rules* (`~/.gemini/`) y *Skills* (`SKILL.md` bajo demanda).
3. **Context Hygiene:**
   - Evitar saturación de tokens (*context bloat*); mantener salidas pesadas o exploraciones amplias aisladas en subagentes para conservar memoria limpia.
4. **Multi-Agent Workflows:**
   - **Single Agent:** Ciclo secuencial leer → editar → verificar para tareas focalizadas.
   - **Orchestrator:** Planificador + ejecutor dentro de una misma sesión.
   - **Subagents:** Delegación aislada para investigación profunda o pruebas en navegador.
   - **Swarm (`/swarm`):** Coordinador + workers paralelos + verificador en tablero compartido.
   - **Dynamic Workflows (`/run-workflow`):** Scripts Python que coordinan `parallel()` y `pipeline()`.
   - **Boost (`/boost`) y Teamwork (`/teamwork`):** Flujos multi-agente con roles críticos (*Critic*, *Challenger*, *Auditor*) para problemas complejos.
5. **Knowledge Work & Building Software:**
   - Guías prácticas para investigación, escritura, configuración de workspace desde el día 1 y construcción de software real paso a paso con verificación.

---

## 4. El Comando `/learn` (`antigravity.google/docs/commands/learn/`)

Permite transformar correcciones y aprendizajes de una sesión en memoria persistente del workspace:
1. **Encuentra la lección:** Analiza correcciones explícitas, intentos fallidos vs solución final y aísla la causa raíz.
2. **Clasifica el formato:** Decide si corresponde a una **Regla** (guardrail / invariante) o a una **Skill** (procedimiento reutilizable).
3. **Propone antes de escribir:** Muestra una vista previa concreta para tu aprobación antes de modificar archivos.

