import { useState } from "react";
    
interface ToDoProps {
    /** Nazwa do wyświetlenia */
    name: string;

    /** id zadania */
    id: number;

    /** status zadania */
    status: boolean;
}
function ToDo(){
    const [task, setTask] = useState<ToDoProps[]>([
        {name: 'Zrobić zakupy', id: 1, status: false},
        {name: 'Posprzątać mieszkanie', id: 2, status: true},
        {name: 'Napisać kod', id: 3, status: false}
    ]);
    const [newTask, setNewTask] = useState<string>('');
    const [newStatus, setNewStatus] = useState<boolean>(false);
    const [filterMode, setFilterMode] = useState<'Wykonane' | 'Niewykonane' | 'Wszystkie'>('Wszystkie');
    const [sortMode, setSortMode] = useState<'oryginalny' | 'alfabetyczne' | 'według stanu'>('oryginalny');
    const [search, setSearch] = useState<string>("");
    // const [copyTask, setCopyTask] = useState<ToDoProps[]>(task)

    function buttonHandler() {
        if(newTask.trim() === '') {
            alert('Nie można dodać pustego zadania!');
            return;
        }
        else{
        let date = {name: newTask, id: Date.now(), status: newStatus}
        setTask([...task, date]);
        // setCopyTask([...task, date]);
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
        function deleteHandler(){
            setTask(task.filter((a) => a.id !== id));
            // setCopyTask(task.setFilterState((a) => a.id !== id));
        }
        return (
            <div className="mb-3">
            <p>{id}. {name}. Status: {status ? 'Wykonane' : 'Niewykonane'}</p> 
            <button onClick={deleteHandler}>delete</button>
        </div>
        );
    }

        const displayTasks = task
            .filter(a => {
                if (filterMode === 'Wykonane') {
                    return a.status === true;
                } else if (filterMode === 'Niewykonane') {
                    return a.status === false;
                } else {
                    return true;
                }
            })
            .sort((a, b) => {
                if (sortMode === 'oryginalny') {
                    return 0;
                }
                else if (sortMode === 'alfabetyczne') {
                    return a.name.localeCompare(b.name);
                } 
                else if (sortMode === 'według stanu') {
                    return Number(a.status) - +b.status;
                }
                else return 0;
            })
            .filter((a) =>{
                if(search.length === 0)
                    return true;
                else
                    return a.name.includes(search)
            });

    return (
<>
        <label htmlFor="taskInput">Dodaj zadanie: </label>
        <input name="task" type="text" onChange={(e) => setNewTask(e.target.value)} id="taskInput" value={newTask} />
        <label htmlFor="statusInput">Status zadania: </label>
        <input type="checkbox" name="status" id="statusInput" checked={newStatus} onChange={(e) => setNewStatus(e.target.checked)} />
        <button onClick={() => buttonHandler()}>Dodaj zadanie</button>
        <p>Filtry</p>
        <button onClick={() => setFilterMode('Wykonane')}>Wykonane</button>
        <button onClick={() => setFilterMode('Niewykonane')}>Niewykonane</button>
        <button onClick={() => setFilterMode('Wszystkie')}>Wszystkie</button>
        <p>sortowanie</p>
        <button onClick={() => setSortMode('oryginalny')}>oryginalny</button>
        <button onClick={() => setSortMode('alfabetyczne')}>alfabetycznie</button>
        <button onClick={() => setSortMode('według stanu')}>według stanu</button>

        <button onClick={() => setTask(task.filter((a) => a.status === false))}> usun wykonane</button>

        <input type="text" name="search" id="search" onChange={(e) => setSearch(e.target.value)}></input>


        <p>Liczba zadań niewykonanych: {task.filter((a) => a.status === false).length}</p>
        <div className="mb-3">
                {displayTasks.map((task, key) => (
                    <Item name={task.name} id={task.id} status={task.status} />
                ))}
        </div>
        </>
    );
}

export default ToDo;