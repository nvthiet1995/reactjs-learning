import type { ReactNode } from 'react';
import { Header } from './Header';

type LayoutProps = {
    user: string;
    children: ReactNode;
};

export function Layout({ user, children }: LayoutProps) {
    return (
        <div className="app">
            <Header user={user} />
            {children}
        </div>
    );
}
