export interface AuditReport {
  valid: boolean;
  violations: string[];
}

function stripComments(content: string): string {
  return content.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '');
}

export class TypeScriptAuditor {
  // 1. Audit component props declaration keywords
  public auditComponentProps(content: string): AuditReport {
    const violations: string[] = [];
    const code = stripComments(content);

    const hasInterface = /\binterface\b/.test(code);
    const hasType = /\btype\b/.test(code);

    if (!hasInterface && !hasType) {
      violations.push("Props Compliance Error: Component props must be declared using interface or type.");
    }

    return {
      valid: violations.length === 0,
      violations
    };
  }

  // 2. Audit input event handler parameter typings
  public auditEventHandlers(content: string): AuditReport {
    const violations: string[] = [];
    const code = stripComments(content);

    const hasReactEvent = /ChangeEvent|MouseEvent|FormEvent/i.test(code);
    const hasAnyEvent = /:\s*any/i.test(code) && /event|e/i.test(code);

    if (!hasReactEvent) {
      violations.push("Event Compliance Error: Input change events must be explicitly typed (e.g. ChangeEvent).");
    }

    if (hasAnyEvent) {
      violations.push("Event Compliance Error: Handlers must not type event parameters as 'any'.");
    }

    return {
      valid: violations.length === 0,
      violations
    };
  }

  // 3. Audit polymorphic list components for generic usage
  public auditGenericComponents(content: string): AuditReport {
    const violations: string[] = [];
    const code = stripComments(content);

    // Look for generic parameter <T> in component definition
    const hasGeneric = /<[A-Z]>\s*\({|class\s+\w+<[A-Z]>/i.test(code) || /interface\s+\w+<[A-Z]>/i.test(code);
    
    if (!hasGeneric) {
      violations.push("Generic Compliance Error: Table component must define a generic type parameter (e.g. <T>).");
    }

    if (code.includes('any[]')) {
      violations.push("Generic Compliance Error: Table items array must not be typed as 'any[]'.");
    }

    return {
      valid: violations.length === 0,
      violations
    };
  }

  // 4. Audit component variant properties for unions
  public auditDiscriminatedUnions(content: string): AuditReport {
    const violations: string[] = [];
    const code = stripComments(content);

    const hasLiteralUnion = /variant\??\s*:\s*(['"]\w+['"]\s*\|\s*)+['"]\w+['"]/i.test(code);
    const hasOpenString = /variant\??\s*:\s*string\b/i.test(code);

    if (!hasLiteralUnion && hasOpenString) {
      violations.push("Union Compliance Error: Variant props must be typed as string literal unions.");
    }

    return {
      valid: violations.length === 0,
      violations
    };
  }
}
