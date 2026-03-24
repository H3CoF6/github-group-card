import 'react';

declare module 'react' {
    interface HTMLAttributes<T> extends AriaAttributes, DOMAttributes<T> {
        tw?: string;
    }
    interface SVGProps<T> extends SVGAttributes<T>, ClassAttributes<T> {
        tw?: string;
    }
}