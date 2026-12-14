import { useState } from "react";
    
interface ToDoProps {
    /** Nazwa do wyświetlenia */
    name: string;

    /** status zadania */
    status: boolean;
}
function ToDo(){
    const [task, setTask] = useState<ToDoProps[]>([
        {name: 'Zrobić zakupy', status: false},
        {name: 'Posprzątać mieszkanie', status: false},
        {name: 'Napisać kod', status: false}
    ]);
    const [newTask, setNewTask] = useState<string>('');
    const [newStatus, setNewStatus] = useState<boolean>(false);

    function buttonHandler() {
        if(newTask.trim() === '') {
            alert('Nie można dodać pustego zadania!');
            return;
        }
        else{
        setTask([...task, {name: newTask, status: newStatus}]);
        setNewTask('');
        setNewStatus(false);}
    }

    interface ItemProps {
        /** Nazwa do wyświetlenia */
        name: string;

        /** id zadania */
        id: number;

        /** status zadania */
        status: boolean;
    }

    function Item({name, id, status}: ItemProps) {

        return (
            <div className="mb-3">
            <p>{id+1}. {name}. Status: {status ? 'Wykonane' : 'Niewykonane'}</p> 
            <button onClick={() => buttonHandler()}>Edit</button>
            <button onClick={() => setTask(task.filter((a, b) => b!== id))}>delete</button>
        </div>
        );
    }

            function Filter(filter: string) {
            if (filter === 'Wykonane') {
                if(task.filter((a) => a.status === true).length === 0){
                    alert('Brak zadań wykonanych!');
                }
                else{setTask([...task].filter((a) => a.status === true));}
            } else if (filter === 'Niewykonane') {
                if(task.filter((a) => a.status === false).length === 0){
                    alert('Brak zadań niewykonanych!');
                }
                else{setTask([...task].filter((a) => a.status === false));}
            } else {
                if(task.length === 0){
                    alert('Brak zadań do wyświetlenia!');
                }
                setTask([...task]);
            }
        }
    return (
<>
        <label htmlFor="taskInput">Dodaj zadanie: </label>
        <input name="task" type="text" onChange={(e) => setNewTask(e.target.value)} id="taskInput" value={newTask} />
        <label htmlFor="statusInput">Status zadania: </label>
        <input type="checkbox" name="status" id="statusInput" checked={newStatus} onChange={(e) => setNewStatus(e.target.checked)} />
        <button onClick={() => buttonHandler()}>Dodaj zadanie</button>
        <p>Filtry</p>
        <button onClick={() => Filter('Wykonane')}>Wykonane</button>
        <button onClick={() => Filter('Niewykonane')}>Niewykonane</button>
        <button onClick={() => Filter('Wszystkie')}>Wszystkie</button>

        <p>Liczba zadań niewykonanych: {task.filter((a) => a.status === false).length}</p>
        <div className="mb-3">
                {task.map((task, key) => (
                    <Item name={task.name} id={key} status={task.status} />
                ))}
        </div>
        </>
    );
}

export default ToDo;