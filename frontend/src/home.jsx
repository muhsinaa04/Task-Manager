import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { DragDropContext, Droppable, Draggable, } from "@hello-pangea/dnd";
import api from "./api/axios";
import Confetti from "react-confetti";


function Home() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const [popup, setPopup] = useState(false);



  const startListening = () => {

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Browser does not support voice input");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.start();

    recognition.onresult = (event) => {
      const speechText = event.results[0][0].transcript;
      setTitle(speechText);   // fills title automatically
    };

    recognition.onerror = (event) => {
      console.log("Voice error:", event.error);
    };
  };



  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    } else {
      fetchTodos();
      fetchProfile();
    }
  }, [navigate]);


  const fetchTodos = async () => {
    try {
      const res = await api.get("/user/todos");
      // console.log(res)
      setTasks(sortByDueDate(res.data.data));
    } catch (error) {
      console.log(error.response?.data?.message);
    }
  };

  const fetchProfile = async () => {
    try {
      const res = await api.get("/profile");

      localStorage.setItem("user", JSON.stringify(res.data.user));

    } catch (err) {
      console.log("Profile fetch failed");
    }
  };

  const addTask = async () => {
    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    if (!category) {
      alert("Please select a category");
      return;
    }

    try {
      if (editId !== null) {
        const res = await api.patch(`/user/todoEdit/${editId}`, {
          title,
          description,
          category,
          date,
          priority
        });

        setTasks(
          sortByDueDate(
            tasks.map(t => (t._id === editId ? res.data.data : t))
          )
        );

        setEditId(null);
      } else {
        const res = await api.post("/user/todoCreate", {
          title,
          description,
          category,
          date,
          priority
        });
        setTasks([...tasks, res.data.data]);
      }
      setTitle("");
      setDescription("");
      setCategory("");
      setDate("");
      setPriority("Medium");
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const toggleComplete = async (index) => {

    const todo = tasks[index];
    if (!todo.completed) {
      setShowConfetti(true);

      setTimeout(() => {
        setShowConfetti(false);
      }, 4000);
    }
    if (!todo.completed) {
      setPopup(true);

      setTimeout(() => {
        setPopup(false);
      }, 4000);
    }
    try {
      const res = await api.patch(`/user/todoEdit/${todo._id}`, {
        completed: !todo.completed,
      });

      const updated = [...tasks];
      updated[index] = res.data.data;
      setTasks(updated);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const deleteTask = async (index) => {
    const todo = tasks[index];
    if (!todo) return;

    if (todo.completed) {
      alert("Completed tasks cannot be deleted!");
      return;
    }

    try {
      const res = await api.delete(`/user/todoDelete/${todo._id}`);
      setTasks(res.data.data);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };


  const editTask = (todo) => {
    setTitle(todo.title);
    setDescription(todo.description);
    setCategory(todo.category)
    setDate(todo.date ? todo.date.slice(0, 10) : "");
    setPriority(todo.priority);
    setEditId(todo._id);
  };



  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleDragEnd = async (result) => {
    if (!result.destination) return;

    const items = Array.from(tasks);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);

    setTasks(items);

    try {
      await api.put("/user/reorder", { items });
    } catch (err) {
      console.log("reorder error");
    }
  };


  const getDueStatus = (date) => {
    if (!date) return "nodate";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(date);
    due.setHours(0, 0, 0, 0);

    if (due < today) return "overdue";
    if (due.getTime() === today.getTime()) return "today";
    return "future";
  };

  const sortByDueDate = (list) => {
    return [...list].sort((a, b) => {
      const order = {
        overdue: 1,
        today: 2,
        future: 3,
        nodate: 4,
      };

      return order[getDueStatus(a.date)] - order[getDueStatus(b.date)];
    });
  };


  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.description.toLowerCase().includes(search.toLowerCase()) ||
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const total = tasks.length;

  const completed = tasks.filter(task => task.completed).length;

  const progress = total > 0
    ? Math.round((completed / total) * 100)
    : 0;



  return (

    <div className="min-h-screen w-full bg-gradient-to-br from-teal-900 via-orange-200 to-orange-400 flex justify-center items-start  py-24">

      {popup && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999] pointer-events-none">
          <div className="bg-white text-teal-900 px-8 py-5 rounded-2xl shadow-2xl text-xl font-bold animate-bounce">
            🎉 Task Completed Successfully!
          </div>
        </div>
      )}

      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          numberOfPieces={300}
          gravity={0.4}
          initialVelocityY={15}
          recycle={false}
          tweenDuration={4000}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 9999,
            pointerEvents: "none",
          }}
        />
      )}

      <div className="bg-gradient-to-br from-teal-900 via-orange-200 backdrop-blur-md rounded-2xl  border border-white/90  shadow-2xl p-8 w-[800px]">
        <h1 className="text-3xl font-bold mb-4 text-center">
          ToDo List
        </h1>

        <div>
          <div className="flex items-center gap-2">
            <label htmlFor="title" className="px-4 py-2 bg-teal-900 rounded text-white font-semibold hover:opacity-90">Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Add title here"
              className="flex-1 border border-gray-800 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-900 text-black bg-transparent placeholder-gray-600"
            />
            <button
              type="button"
              onClick={startListening}
              className="px-3 py-2 bg-white/40 rounded text-white hover:bg-black/70"
            >
              🎤
            </button>
          </div>
          <br />

          <div className="flex items-center gap-2">
            <label htmlFor="description" className="px-4 py-2 bg-teal-900 rounded text-white font-semibold hover:opacity-90">Description</label>
            <input
              id="description"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add description here"
              className="flex-1 border border-gray-800 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-900 text-black bg-transparent placeholder-gray-600"
            />
            <button
              type="button"
              onClick={startListening}
              className="px-3 py-2 bg-white/40 rounded text-white hover:bg-black/70"
            >
              🎤
            </button>
          </div>
          <br />

          <div className="flex items-center gap-2">
            <label htmlFor="category" className="px-4 py-2 bg-teal-900 rounded text-white font-semibold hover:opacity-90">Category</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="flex-1 border border-gray-800 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-900 text-black bg-transparent placeholder-gray-600"
            >
              <option value="" className="text-black">Select category</option>
              <option value="Work" className="text-black">Work</option>
              <option value="Personal" className="text-black">Personal</option>
              <option value="Urgent" className="text-black">Urgent</option>
            </select>
          </div>
          <br />



          <div className="flex items-center gap-2">
            <label htmlFor="date" className="px-4 py-2 bg-teal-900 rounded text-white font-semibold hover:opacity-90">Date</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder=""
              className="flex-1 border border-gray-800 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-900 text-black bg-transparent placeholder-gray-600"
            />
          </div>
          <br />
          <div className="flex items-center gap-2">
            <label htmlFor="priority" className="px-4 py-2 bg-teal-900 rounded text-white font-semibold hover:opacity-90">Priority</label>
            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="flex-1 border border-gray-800 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-900 text-black bg-transparent placeholder-gray-600"
            >
              <option value="High" className="text-black">High🔴</option>
              <option value="Medium" className="text-black">Medium🟡</option>
              <option value="Low" className="text-black">Low🟢</option>
            </select>
          </div>


          <br /><br />
          <button
            onClick={addTask}
            className="px-4 py-2 bg-teal-900 rounded text-white font-semibold rounded hover:opacity-90 transition"
          >
            {editId !== null ? "Update" : "Add"}
          </button>
        </div>
        {/* <br /> */}

        <div className="mt-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold">
              Progress ({completed}/{total})
            </h2>

            <span className="text-sm font-medium">
              {progress}% Completed
            </span>
          </div>

          <div className="h-[28px] bg-gray-300 rounded-full h-5 overflow-hidden">
            <div
              className="h-full bg-green-600 h-5 transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        <br />

        <div className="mb-4">
          <input
            type="text"
            placeholder="Search todos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-gray-800 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-900 text-black bg-transparent placeholder-gray-600"
          />
        </div>


        <ul className="space-y-3">
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="todos">
              {(provided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="space-y-3"
                >
                  {filteredTasks.map((t, index) => (
                    <Draggable key={t._id} draggableId={t._id} index={index}>
                      {(provided) => (
                        <div
                          className="flex justify-between items-start bg-gray-50/80 border border-gray-200 rounded-lg px-4 py-3 shadow-md"
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          <input
                            type="checkbox"
                            checked={!!t.completed}
                            onChange={() => toggleComplete(index)}

                            className="w-4 h-4 accent-green-600"
                          />

                          <div className={`flex-1 ${t.completed ? "line-through text-gray-400" : "text-gray-800"}`}>

                            <p><strong>Title:</strong>{t.title}</p>
                            <p><strong>Description:</strong>{t.description}</p>
                            <p><strong>Category:</strong>{t.category}</p>
                            <p>
                              <strong>Priority:</strong>{" "}
                              <span
                                className={
                                  t.priority === "High"
                                    ? "text-red-600 font-bold"
                                    : t.priority === "Medium"
                                      ? "text-yellow-600 font-semibold"
                                      : "text-green-600"
                                }
                              >
                                {t.priority || "Medium"}
                              </span>
                            </p>
                            <p>
                              <strong>Due Date:</strong>{" "}
                              {t.date ? new Date(t.date).toLocaleDateString() : "No date"}

                              {getDueStatus(t.date) === "overdue" && (
                                <span className="text-red-600 font-semibold"> ⚠️ Overdue</span>
                              )}

                              {getDueStatus(t.date) === "today" && (
                                <span className="text-orange-600 font-semibold"> ⚠️ Today</span>
                              )}
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => editTask(t)}
                              className="text-yellow-500 hover:text-yellow-600"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() => deleteTask(index)}
                              className="hover:opacity-70"
                            >
                              🗑
                            </button>

                          </div>
                        </div>


                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>

        </ul>
      </div>
    </div>
  );
}

export default Home;
