const taskInputElem =
    document.querySelector(
        '#taskInput',
    );
const searchInput =
    document.getElementById(
        'searchInput',
    );
const taskListElem =
    document.querySelector('#taskList');

let tasks = [];

const buttonClass =
    'cursor-pointer rounded-md border border-slate-300 bg-white px-3 py-2 hover:bg-blue-100 active:scale-90';

taskInputElem.onkeydown = function (
    event,
) {
    if (event.key === 'Enter') {
        addBtn();
    }
};

function addBtn() {
    const taskInput =
        taskInputElem.value.trim();

    if (taskInput === '') {
        return;
    }

    if (
        tasks.some(
            (item) =>
                item.toLowerCase() ===
                taskInput.toLowerCase(),
        )
    ) {
        return;
    }

    tasks.push(taskInput);
    taskInputElem.value = '';

    const list =
        document.createElement('li');
    list.className =
        'flex items-center justify-between gap-3 border-b border-blue-200 px-4 py-3 hover:bg-yellow-100';

    const task =
        document.createElement('span');
    task.className =
        'flex-1 text-lg break-all';
    task.textContent = taskInput;

    const buttonHolders =
        document.createElement('div');
    buttonHolders.className =
        'flex gap-2';

    const completedBtn =
        document.createElement(
            'button',
        );
    completedBtn.className =
        buttonClass;
    completedBtn.textContent = '✅';
    completedBtn.onclick = completeTask;

    const editBtn =
        document.createElement(
            'button',
        );
    editBtn.className = buttonClass;
    editBtn.textContent = '✏️';
    editBtn.onclick = editTaskk;

    const deleteBtn =
        document.createElement(
            'button',
        );
    deleteBtn.className = buttonClass;
    deleteBtn.textContent = '❌';
    deleteBtn.onclick = deleteTask;

    buttonHolders.append(
        completedBtn,
        editBtn,
        deleteBtn,
    );
    list.append(task, buttonHolders);
    taskListElem.append(list);

    function completeTask() {
        task.classList.toggle(
            'line-through',
        );
        task.classList.toggle(
            'opacity-40',
        );
    }

    function editTaskk() {
        const editTaskinput =
            document.createElement(
                'input',
            );
        editTaskinput.type = 'text';
        editTaskinput.className =
            'min-w-0 flex-1 border-b-2 border-blue-900 bg-white px-3 py-2 outline-none';
        editTaskinput.value =
            task.textContent;

        const buttonHolders2 =
            document.createElement(
                'div',
            );
        buttonHolders2.className =
            'flex gap-2';

        const saveBtn =
            document.createElement(
                'button',
            );
        saveBtn.className = buttonClass;
        saveBtn.textContent = 'Save';
        saveBtn.onclick = saveTask;

        const cancelBtn =
            document.createElement(
                'button',
            );
        cancelBtn.className =
            buttonClass;
        cancelBtn.textContent =
            'Cancel';
        cancelBtn.onclick = cancelTask;

        buttonHolders2.append(
            saveBtn,
            cancelBtn,
        );
        list.replaceChild(
            editTaskinput,
            task,
        );
        list.replaceChild(
            buttonHolders2,
            buttonHolders,
        );

        function saveTask() {
            const position =
                tasks.indexOf(
                    task.textContent,
                );
            const newValue =
                editTaskinput.value.trim();

            if (newValue === '') {
                return;
            }

            if (
                tasks.some(
                    (item, i) =>
                        item.toLowerCase() ===
                            newValue.toLowerCase() &&
                        i !== position,
                )
            ) {
                return;
            }

            tasks.splice(
                position,
                1,
                newValue,
            );
            task.textContent = newValue;
            cancelTask();
        }

        function cancelTask() {
            list.replaceChild(
                task,
                editTaskinput,
            );
            list.replaceChild(
                buttonHolders,
                buttonHolders2,
            );
        }
    }

    function deleteTask() {
        const position = tasks.indexOf(
            task.textContent,
        );

        if (position === -1) {
            return;
        }

        tasks.splice(position, 1);
        list.remove();
    }
}

function searchTasks() {
    const searchValue =
        searchInput.value.toLowerCase();

    for (const list of taskListElem.children) {
        const task =
            list.querySelector('span');

        if (task === null) {
            continue;
        }

        const taskName =
            task.textContent.toLowerCase();
        list.hidden =
            !taskName.includes(
                searchValue,
            );
    }
}
