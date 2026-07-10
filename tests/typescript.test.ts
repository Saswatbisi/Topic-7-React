import { TypeScriptAuditor } from '../src/typescriptAuditor';

describe('TypeScript with React Auditor Tests', () => {
  let auditor: TypeScriptAuditor;

  beforeEach(() => {
    auditor = new TypeScriptAuditor();
  });

  describe('Component prop definition audits', () => {
    test('should pass validation on interface or type definitions', () => {
      const content = `
        import React from 'react';
        interface ButtonProps {
          label: string;
        }
        export function Button({ label }: ButtonProps) {
          return <button>{label}</button>;
        }
      `;
      const report = auditor.auditComponentProps(content);

      expect(report.valid).toBe(true);
      expect(report.violations).toHaveLength(0);
    });

    test('should flag components missing prop declarations', () => {
      const content = `
        import React from 'react';
        export function Button({ label }) {
          return <button>{label}</button>;
        }
      `; // Missing interface or type
      const report = auditor.auditComponentProps(content);

      expect(report.valid).toBe(false);
      expect(report.violations[0]).toContain("props must be declared using interface or type");
    });
  });

  describe('Event handler parameter audits', () => {
    test('should pass validation on React events ChangeEvent or MouseEvent', () => {
      const content = `
        import React from 'react';
        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          console.log(e.target.value);
        };
      `;
      const report = auditor.auditEventHandlers(content);

      expect(report.valid).toBe(true);
      expect(report.violations).toHaveLength(0);
    });

    test('should flag handlers typing events as any', () => {
      const content = `
        import React from 'react';
        const handleChange = (e: any) => {
          console.log(e.target.value);
        }; // Event typed as any
      `;
      const report = auditor.auditEventHandlers(content);

      expect(report.valid).toBe(false);
      expect(report.violations.join(' ')).toContain("not type event parameters as 'any'");
    });

    test('should flag handlers missing React event models', () => {
      const content = `
        import React from 'react';
        const handleChange = (e) => {
          console.log(e.target.value);
        }; // Event untyped
      `;
      const report = auditor.auditEventHandlers(content);

      expect(report.valid).toBe(false);
      expect(report.violations[0]).toContain("events must be explicitly typed");
    });
  });

  describe('Table generics audits', () => {
    test('should pass validation on generic type T declarations', () => {
      const content = `
        interface TableProps<T> {
          items: T[];
          renderRow: (item: T) => React.ReactNode;
        }
        export function Table<T>({ items, renderRow }: TableProps<T>) {
          return <table>{items.map(renderRow)}</table>;
        }
      `;
      const report = auditor.auditGenericComponents(content);

      expect(report.valid).toBe(true);
      expect(report.violations).toHaveLength(0);
    });

    test('should flag tables typing items as any[]', () => {
      const content = `
        interface TableProps {
          items: any[];
        }
      `;
      const report = auditor.auditGenericComponents(content);

      expect(report.valid).toBe(false);
      expect(report.violations[0]).toContain("must define a generic type parameter");
      expect(report.violations[1]).toContain("must not be typed as 'any[]'");
    });
  });

  describe('Variant props union audits', () => {
    test('should pass on variant literal unions', () => {
      const content = `
        interface ButtonProps {
          variant: 'primary' | 'secondary' | 'danger';
        }
      `;
      const report = auditor.auditDiscriminatedUnions(content);

      expect(report.valid).toBe(true);
      expect(report.violations).toHaveLength(0);
    });

    test('should flag variant properties typed as open string', () => {
      const content = `
        interface ButtonProps {
          variant: string;
        }
      `;
      const report = auditor.auditDiscriminatedUnions(content);

      expect(report.valid).toBe(false);
      expect(report.violations[0]).toContain("typed as string literal unions");
    });
  });
});
