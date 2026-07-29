import { createContext, useContext, useEffect, useEffectEvent, useState } from "react"
import moon from '/icon-moon.svg'
import sun from '/icon-sun.svg'
import cross from '/icon-cross.svg'
import check from '/icon-check.svg'

const AddToDo = ({todo, onChange}) => {
  const theme = useContext(ThemeContext)
  console.log('rendering AdToDo component');
  
    return (
        <input className={`w-full py-3 focus:outline-none hover:text-blue-400 ${theme == 'light'? 'text-gray-900 border-gray-900': 'text-gray-100 border-gray-100'}`} type="text" value={todo} onChange={onChange} placeholder="create new todo" />
    )
}

const SearchTodo = ({searchKey, onChange}) => {
  const theme = useContext(ThemeContext)
  
  return (
    <input className={`focus:outline-none w-full py-3 hover:text-blue-400 ${theme == 'light'? 'text-gray-900 border-gray-900': 'text-gray-100 border-gray-100'}`} value={searchKey} onChange={onChange} placeholder="search here" />
  )
}

const Task = ({content, stuats, onClick, onChangeStatus, onClickEdit}) => {
  const theme = useContext(ThemeContext)
  console.log('rendering Task component');
  
  return (
    <div onClick={onClickEdit} className={`flex justify-between p-3 w-full border-b-1 ${theme == 'light'? 'border-gray-200': 'border-gray-600'} hover:shadow-lg`}>
      <div className="flex gap-2">
        <button onClick={onChangeStatus} className={`w-6 h-6 flex justify-center items-center border-1 ${theme == 'light'? 'border-gray-200': 'border-gray-600'} hover:border-blue-400 rounded-full ${stuats? 'bg-blue-400': ''}`}>
          {stuats && <img className="w-3 h-3" src={check} alt="check" /> }
        </button>
        <p>{content}</p>
      </div>
      <button className={`w-6 h-6 flex justify-center items-center rounded ${theme == 'light'? 'hover:bg-gray-100': 'hover:bg-gray-500'}`} onClick={onClick}><img className="w-4 h-4" src={cross} alt="cross" /></button>
    </div>
  )
}

const Modal = ({isOpen, value, onSave, onClose}) => {
  const [task, setTask] = useState(value)
  const theme = useContext(ThemeContext)
  const handleChangeTask = e => {
    setTask(e.target.value)
  }
  const handleEditTodo = e => {
    e.preventDefault()
    onSave(task)

  }
  if(!isOpen) return null
  return (
    <form onSubmit={handleEditTodo} className={`fixed inset-0 bg-black/50 flex items-center justify-center`}>
      <div className={`p-2 w-9/10 md:w-4/10 ${theme == 'light'? 'bg-white': 'bg-gray-800'} rounded shadow-lg`}>
        <div className={`flex flex-col gap-4`}>
          <h1 className="text-center uppercase text-lg p-1 text-blue-400">edit todo</h1>
          <input className={`focus:outline-none w-full p-2 shadow hover:shadow-blue-400 rounded border-1 ${theme == 'light'? 'text-gray-900 border-gray-900': 'text-gray-100 border-gray-100'}`} value={task} onChange={handleChangeTask} />
         <div className={`text-lg flex justify-between`}>
          <button className={`p-2 rounded ${theme == 'light'? '': 'text-white'} bg-green-400 hover:bg-green-300`} type="submit" onClick={handleEditTodo}>Save</button>
          <button className={`p-2 rounded ${theme == 'light'? 'bg-gray-100 hover:bg-gray-200': 'text-white bg-gray-700 hover:bg-gray-600'}`} onClick={onClose}>Cancle</button>
         </div>
        </div>
      </div>
    </form>
  )
}

const initialTheme = localStorage.getItem('theme') ?? 'light';
const initialTodoList = JSON.parse(localStorage.getItem('data')) ?? []


export const ThemeContext = createContext(initialTheme)
const Container = () => {
    const [todo, setTodo] = useState('')
    const [todoList, setTodoList] = useState(initialTodoList)
    const [filterkey, setFilterkey] = useState('all')
    const [status, setStatus] = useState(false)
    const [theme, setTheme] = useState(initialTheme);
    const [searchKey, setSearchKey] = useState('')
    const [filteredTodoList, setFilteredTodoList] = useState(todoList)
    const [showToast, setShowToast] = useState(false)
    const [toastValue, setToastValue] = useState('')
    const [modleStatus, setModleStatus] = useState(false)
    const [editTodoId, setEditTodoId] = useState(0)
    const editedTodo = filteredTodoList.filter(t => t.id == editTodoId)
    



    const activeTasks = todoList.filter(t => !t.stuats)

    const handleChange = e => {
        setTodo(e.target.value)
    }
    
    const handleAddTodo = e => {
      e.preventDefault();
      if(todo.length > 2) {
        setTodoList([...todoList, {id: todoList.length == 0? 1: todoList[todoList.length - 1].id + 1, task: todo, stuats: status}])
        setStatus(false)
        setTodo('')
        setToastValue('todo added to list successfully')
        setShowToast(true)
        setTimeout(() => {
          setToastValue('')
          setShowToast(false)
        }, [2000])
      }
    }
    const handleChangeSearchKey = e => {      
      setSearchKey(e.target.value)
    }

    const handledeleteTask = (e, id) => {
      e.stopPropagation()
      setTodoList(todoList.filter(t => t.id !== id))
      setToastValue('todo deleted from list')
      setShowToast(true)
      setTimeout(() => {
        setToastValue('')
        setShowToast(false)
      }, [2000])
    }

    const handleChangeStatus = (e, id) => {
      e.stopPropagation()
      setTodoList(todoList.map(t => t.id == id? {...t, stuats: !t.stuats}: t))
    }
    const handlefilterkey = key => {
      setFilterkey(key)
    }
    const handleChangeNewStatus = () => {
      setStatus(s => !s);
    }
    const handleClearComplated = () => {
      setTodoList(todoList.filter(t => !t.stuats))
    }
    const handleChangeTheme = (theme) => {
      setTheme(theme)
    }

    const handleEditTodo = value => {
      setTodoList(todoList.map(t => t.id == editTodoId? {...t, task: value}: t))
      setModleStatus(false)
      setEditTodoId(0)
      setToastValue('todo edited successfully')
      setShowToast(true)
      setTimeout(() => {
        setToastValue('')
        setShowToast(false)
      }, [2000])
    }

    const handleCloseModal = () => {
      setModleStatus(false)
      setEditTodoId(0)
    }

    const handleClickEdit = id => {
      setModleStatus(true)
      setEditTodoId(id)
    }


    let tasksList
    // let filteredTodo = todoList
    // if(filterkey == 'active') filteredTodo = todoList.filter(t => !t.stuats)
    // else if(filterkey == 'complated') filteredTodo = todoList.filter(t => t.stuats)
    
    
    if(filteredTodoList.length == 0) tasksList = <div className="uppercase text-center p-3 text-gray-400">no tasks found</div>
    else {
      // if(searchKey) {
      //   filteredTodo = filteredTodo.filter(t => t.task.includes(searchKey))
      // }
      tasksList = filteredTodoList.map(t => {
        return (
          <Task onClickEdit={() => handleClickEdit(t.id)} key={t.id} content={t.task} stuats={t.stuats} onClick={e =>  handledeleteTask(e, t.id)} onChangeStatus={e => handleChangeStatus(e, t.id)} />
        )
      })
    }
    
    console.log('renering the app');
    // get them from localStorage sideEffects
    useEffect(() => {
      localStorage.setItem('theme', theme)
      console.log('run theme effect');
      
    }, [theme])
    useEffect(() => {
      localStorage.setItem('data', JSON.stringify(todoList))
      console.log('run store data effect');
      
    }, [todoList])

    const onSearchkeyChange = useEffectEvent((searchKey, filterkey, todoList) => {
       setFilteredTodoList(() => {
        let result = todoList
        if(searchKey) {
          result = result.filter(t => t.task.includes(searchKey))
        }
        switch (filterkey) {
          case 'active':
            result = result.filter(t => !t.stuats)
            break;
        
          case 'complated':
            result = result.filter(t => t.stuats)
            break;
        }
        return result
       })
    })

    useEffect(() => {
      const searchTimeout = setTimeout(() => {
        onSearchkeyChange(searchKey, filterkey, todoList)
      }, 250)
      return () => clearTimeout(searchTimeout)
    }, [searchKey, filterkey, todoList])


    console.log(editedTodo[0] && editedTodo[0].task);
    
    
  return (
    <ThemeContext.Provider value={theme}>
    <div className={`container min-w-screen min-h-screen mx-auto ${theme == 'light'? 'bg-gray-100 bg-[url(/bg-mobile-light.jpg)] text-gray-600': 'bg-gray-900 bg-[url(/bg-mobile-dark.jpg)] text-gray-300'} bg-no-repeat min-h-screen break-words`} style={{backgroundSize: '100% 30vh'}}>
      {/* toast */}
      {showToast && <div className={`fixed top-5 right-3 rounded shadow p-2 ${theme == 'light'? 'bg-white/50 text-gray-700': 'bg-gray-700/50 text-white'}`}>{toastValue}</div>}

      {/* modal */}
      <div>
        <Modal key={editTodoId} isOpen={modleStatus} onSave={handleEditTodo} onClose={handleCloseModal} value={editedTodo[0] ? editedTodo[0].task: ''} />
      </div>

      <div className={`w-full md:w-1/2 mx-auto p-3 md:p-6 lg:p-10 text-sm md:text-md  space-y-6`} >
        {/* header */}
        <div className="flex justify-between">
            <h1 className="text-white font-bold text-2xl md:text-3xl lg:text-4xl uppercase" style={{letterSpacing: '1rem'}}>todo</h1>
            <button className="p-1 rounded-full hover:shadow-sm hover:shadow-white " onClick={() => handleChangeTheme(theme == 'light'? 'dark': 'light')}><img className="w-6 h-6" src={theme=='light'?moon: sun} alt={theme=='light'? 'moon icon': 'sun icon'}/></button>
        </div>
        {/* create new todo */}
        <div>
            <form onSubmit={handleAddTodo} className={`flex ${theme == 'light'? 'bg-white': 'bg-gray-800'} items-center gap-3 px-3 rounded shadow-sm hover:shadow-md hover:shadow-blue-400`}>
              <button type="button" onClick={handleChangeNewStatus} className={`w-6 h-6 flex justify-center items-center border-1 ${theme == 'light'? 'border-gray-200': 'border-gray-600'} hover:border-blue-400 rounded-full ${status? 'bg-blue-400': ''}`}>
              {status && <img className="w-3 h-3" src={check} alt="check" /> }
            </button>
              <AddToDo todo={todo} onChange={handleChange} />
            </form>
        </div>

        

        {/* tasks list */}
        <div className={`${theme == 'light'? 'bg-white': 'bg-gray-800'} rounded shadow-sm`}>
          {/* searck todo */}
          <form onSubmit={e => e.preventDefault()} className={`${theme == 'light'? 'bg-white': 'bg-gray-800'}  px-3 rounded shadow-sm hover:shadow-md hover:shadow-blue-400`}>
            <SearchTodo searchKey={searchKey} onChange={handleChangeSearchKey} />
          </form>
          {tasksList}
          <div className={`text-sm  flex justify-between p-1 w-full  text-gray-500`}>
            <p className="p-2">{activeTasks.length} items left</p>
            <div className={`hidden md:block lg:block ${theme == 'light'? 'bg-white text-gray-500': 'bg-gray-800 text-gray-100'}`}>
              <div className="flex justify-between mx-auto">
                <button className={`p-3 ${filterkey == 'all'? 'text-blue-400 ': ''} hover:text-blue-400`} onClick={() => handlefilterkey('all')}>All</button>
                <button className={`p-3 ${filterkey == 'active'? 'text-blue-400': ''} hover:text-blue-400`} onClick={() => handlefilterkey('active')}>Active</button>
                <button className={`p-3 ${filterkey == 'complated'? 'text-blue-400': ''} hover:text-blue-400`} onClick={() => handlefilterkey('complated')}>Complated</button>
              </div>
            </div>
            <button onClick={handleClearComplated} className={`p-2 rounded ${activeTasks.length == todoList.length? '': theme == 'light'? 'hover:bg-gray-100': 'text-gray-600 hover:bg-gray-500'}`} disabled={activeTasks.length == todoList.length}>Clear All Complated</button>
            
          </div>
        </div>

        {/* filter tasks */}
        <div className={`block md:hidden lg:hidden ${theme == 'light'? 'bg-white text-gray-500': 'bg-gray-800 text-gray-100'} rounded shadow-sm`}>
          <div className="flex justify-between mx-auto">
            <button className={`p-3 ${filterkey == 'all'? 'text-blue-400 ': ''} hover:text-blue-400`} onClick={() => handlefilterkey('all')}>All</button>
            <button className={`p-3 ${filterkey == 'active'? 'text-blue-400': ''} hover:text-blue-400`} onClick={() => handlefilterkey('active')}>Active</button>
            <button className={`p-3 ${filterkey == 'complated'? 'text-blue-400': ''} hover:text-blue-400`} onClick={() => handlefilterkey('complated')}>Complated</button>
          </div>
        </div>
      </div>
    </div>
    </ThemeContext.Provider>
  )
}

export default Container
