// Validates all structured content (schema + cross references). Exit code 1 on failure.
import { validateContent, projects, publications } from "../../src/content";
validateContent();
console.log(`content ok: ${projects.length} projects, ${publications.length} publications`);
