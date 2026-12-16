import type { ReactNode } from 'react';
import type { Priority } from '../types';

type BadgeProps = {
    tone: Priority;
    children: ReactNode;
};

export function Badge({ tone, children }: BadgeProps) {
    return <span className={`badge badge-${tone}`}>{children}</span>;
}
