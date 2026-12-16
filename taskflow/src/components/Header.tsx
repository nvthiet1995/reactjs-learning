type HeaderProps = {
    user: string;
};

export function Header({ user }: HeaderProps) {
    return (
        <header>
            <h1>TaskFlow</h1>
            <span>Hi, {user}</span>
        </header>
    );
}
