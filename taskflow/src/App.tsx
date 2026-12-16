import './App.css'
import { Layout } from './components/Layout'
import type { Task } from './types'
import { TaskCard } from './components/TaskCard'

const initialTasks: Task[] = [
  { id: 1, title: 'Learn JSX', done: true, priority: 'low' },
  { id: 2, title: 'Build TaskFlow', done: false, priority: 'medium' },
  { id: 3, title: 'Write tests', done: false, priority: 'high' },
];


function App() {
  const user = 'Thiet';
  const left = initialTasks.filter(task => !task.done).length;

  return (
    <Layout user={user}>
      <main>
        <ul>
          {initialTasks.map(task => <TaskCard key={task.id} task={task} />)}
        </ul>
        {left > 0 && <p>{left} tasks to go</p>}
      </main>
    </Layout>
  );
}

export default App
