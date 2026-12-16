import type { Task } from '../types';
import { Badge } from './Badge';

export function TaskCard({ task }: { task: Task }) {
    return (
        <li className="task-card">
            <Badge tone={task.priority}>{task.priority}</Badge>
            <span>{task.title}</span>
        </li>
    );
}