import { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000/api";


function App() {

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [username, setUsername] = useState(
    localStorage.getItem("username")
  );

  const [isStaff, setIsStaff] = useState(
    localStorage.getItem("is_staff") === "true"
  );


  const [user, setUser] = useState(null);

  const [teams, setTeams] = useState([]);

  const [projects, setProjects] = useState([]);

  const [tasks, setTasks] = useState([]);

  const [users, setUsers] = useState([]);

  const [progress, setProgress] = useState([]);


  const [loginUsername, setLoginUsername] = useState("");

  const [loginPassword, setLoginPassword] = useState("");


  const [teamName, setTeamName] = useState("");

  const [teamDescription, setTeamDescription] = useState("");


  const [projectName, setProjectName] = useState("");

  const [projectDescription, setProjectDescription] = useState("");

  const [projectTeam, setProjectTeam] = useState("");

  const [projectStartDate, setProjectStartDate] = useState("");

  const [projectStatus, setProjectStatus] =
    useState("PLANNING");


  const [taskTitle, setTaskTitle] = useState("");

  const [taskDescription, setTaskDescription] = useState("");

  const [taskProject, setTaskProject] = useState("");

  const [taskPriority, setTaskPriority] =
    useState("MEDIUM");

  const [taskStatus, setTaskStatus] =
    useState("TODO");

  const [taskDeadline, setTaskDeadline] =
    useState("");

  const [taskAssignee, setTaskAssignee] =
    useState("");


  const [progressTask, setProgressTask] =
    useState("");

  const [progressPercentage, setProgressPercentage] =
    useState(0);

  const [progressDescription, setProgressDescription] =
    useState("");

  const [progressBlocker, setProgressBlocker] =
    useState("");


  const authHeaders = {

    "Content-Type": "application/json",

    Authorization: `Token ${token}`,

  };


  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        `${API}/login/`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            username: loginUsername,
            password: loginPassword
          })
        }
      );


      const data = await response.json();


      if (!response.ok) {

        alert(
          data.error || "Login failed"
        );

        return;
      }


      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "username",
        data.username
      );

      localStorage.setItem(
        "is_staff",
        data.is_staff
      );


      setToken(data.token);

      setUsername(data.username);

      setIsStaff(data.is_staff);


      setLoginUsername("");

      setLoginPassword("");

    } catch (error) {

      console.error(error);

      alert(
        "Cannot connect to backend"
      );

    }

  };


  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("username");

    localStorage.removeItem("is_staff");


    setToken(null);

    setUsername(null);

    setIsStaff(false);

    setUser(null);

    setTeams([]);

    setProjects([]);

    setTasks([]);

    setProgress([]);

  };


  const loadUser = async () => {

    try {

      const response = await fetch(
        `${API}/me/`,
        {
          headers: authHeaders
        }
      );


      if (!response.ok) {

        handleLogout();

        return;
      }


      const data = await response.json();


      setUser(data);

      setIsStaff(data.is_staff);


      localStorage.setItem(
        "is_staff",
        data.is_staff
      );

    } catch (error) {

      console.error(error);

    }

  };


  const loadTeams = async () => {

    try {

      const response = await fetch(
        `${API}/teams/`,
        {
          headers: authHeaders
        }
      );


      const data = await response.json();


      if (response.ok) {

        setTeams(data);

      } else {

        console.error(data);

      }

    } catch (error) {

      console.error(error);

    }

  };


  const loadProjects = async () => {

    try {

      const response = await fetch(
        `${API}/projects/`,
        {
          headers: authHeaders
        }
      );


      const data = await response.json();


      if (response.ok) {

        setProjects(data);

      } else {

        console.error(data);

      }

    } catch (error) {

      console.error(error);

    }

  };


  const loadTasks = async () => {

    try {

      const response = await fetch(
        `${API}/tasks/`,
        {
          headers: authHeaders
        }
      );


      const data = await response.json();


      if (response.ok) {

        setTasks(data);

      } else {

        console.error(data);

      }

    } catch (error) {

      console.error(error);

    }

  };


  const loadUsers = async () => {

    if (!isStaff) return;


    try {

      const response = await fetch(
        `${API}/teams/users/`,
        {
          headers: authHeaders
        }
      );


      const data = await response.json();


      if (response.ok) {

        setUsers(data);

      } else {

        console.error(data);

      }

    } catch (error) {

      console.error(error);

    }

  };


  const loadProgress = async () => {

    try {

      const response = await fetch(
        `${API}/progress/`,
        {
          headers: authHeaders
        }
      );


      const data = await response.json();


      if (response.ok) {

        setProgress(data);

      } else {

        console.error(data);

      }

    } catch (error) {

      console.error(error);

    }

  };


  useEffect(() => {

    if (!token) return;


    loadUser();

    loadTeams();

    loadProjects();

    loadTasks();

    loadProgress();

  }, [token]);


  useEffect(() => {

    if (token && isStaff) {

      loadUsers();

    }

  }, [token, isStaff]);


  const createTeam = async (e) => {

    e.preventDefault();


    try {

      const response = await fetch(
        `${API}/teams/`,
        {
          method: "POST",

          headers: authHeaders,

          body: JSON.stringify({
            name: teamName,
            description: teamDescription
          })
        }
      );


      const data = await response.json();


      if (!response.ok) {

        console.error(data);

        alert(
          "Team creation failed"
        );

        return;

      }


      alert(
        "Team created successfully"
      );


      setTeamName("");

      setTeamDescription("");


      loadTeams();

    } catch (error) {

      console.error(error);

    }

  };


  const addMember = async (
    teamId,
    userId
  ) => {

    if (!userId) {

      alert(
        "Select a user first"
      );

      return;

    }


    try {

      const response = await fetch(
        `${API}/teams/${teamId}/add-member/`,
        {
          method: "POST",

          headers: authHeaders,

          body: JSON.stringify({
            user_id: Number(userId)
          })
        }
      );


      const data = await response.json();


      if (!response.ok) {

        alert(
          data.error ||
          "Failed to add member"
        );

        return;

      }


      alert(data.message);


      loadTeams();

    } catch (error) {

      console.error(error);

    }

  };


  const removeMember = async (
    teamId,
    userId
  ) => {

    try {

      const response = await fetch(
        `${API}/teams/${teamId}/remove-member/`,
        {
          method: "POST",

          headers: authHeaders,

          body: JSON.stringify({
            user_id: userId
          })
        }
      );


      const data = await response.json();


      if (!response.ok) {

        alert(
          data.error ||
          "Failed to remove member"
        );

        return;

      }


      alert(data.message);


      loadTeams();

    } catch (error) {

      console.error(error);

    }

  };


  const createProject = async (e) => {

    e.preventDefault();


    try {

      const response = await fetch(
        `${API}/projects/`,
        {
          method: "POST",

          headers: authHeaders,

          body: JSON.stringify({

            name: projectName,

            description:
              projectDescription,

            team: Number(projectTeam),

            start_date:
              projectStartDate,

            status:
              projectStatus

          })
        }
      );


      const data = await response.json();


      if (!response.ok) {

        console.error(data);

        alert(
          "Project creation failed"
        );

        return;

      }


      alert(
        "Project created successfully"
      );


      setProjectName("");

      setProjectDescription("");

      setProjectTeam("");

      setProjectStartDate("");

      setProjectStatus("PLANNING");


      loadProjects();

    } catch (error) {

      console.error(error);

    }

  };


  const createTask = async (e) => {

    e.preventDefault();


    try {

      const response = await fetch(
        `${API}/tasks/`,
        {
          method: "POST",

          headers: authHeaders,

          body: JSON.stringify({

            title: taskTitle,

            description:
              taskDescription,

            project:
              Number(taskProject),

            assigned_to:
              Number(taskAssignee),

            priority:
              taskPriority,

            status:
              taskStatus,

            deadline:
              taskDeadline || null

          })
        }
      );


      const data = await response.json();


      if (!response.ok) {

        console.error(data);

        alert(
          data.detail ||
          "Task creation failed"
        );

        return;

      }


      alert(
        "Task created successfully"
      );


      setTaskTitle("");

      setTaskDescription("");

      setTaskProject("");

      setTaskPriority("MEDIUM");

      setTaskStatus("TODO");

      setTaskDeadline("");

      setTaskAssignee("");


      loadTasks();

    } catch (error) {

      console.error(error);

    }

  };


  const updateTaskStatus = async (
    taskId,
    newStatus
  ) => {

    try {

      const response = await fetch(
        `${API}/tasks/${taskId}/`,
        {
          method: "PATCH",

          headers: authHeaders,

          body: JSON.stringify({
            status: newStatus
          })
        }
      );


      if (response.ok) {

        loadTasks();

      } else {

        const data =
          await response.json();

        alert(
          data.detail ||
          "Failed to update task"
        );

      }

    } catch (error) {

      console.error(error);

    }

  };


  const deleteTask = async (
    taskId
  ) => {

    if (
      !window.confirm(
        "Delete this task?"
      )
    ) {

      return;

    }


    try {

      const response = await fetch(
        `${API}/tasks/${taskId}/`,
        {
          method: "DELETE",

          headers: authHeaders
        }
      );


      if (response.ok) {

        loadTasks();

      } else {

        alert(
          "Failed to delete task"
        );

      }

    } catch (error) {

      console.error(error);

    }

  };


  const submitProgress = async (e) => {

    e.preventDefault();


    if (!progressTask) {

      alert(
        "Please select a task"
      );

      return;

    }


    if (
      progressDescription.trim() === ""
    ) {

      alert(
        "Please describe your progress"
      );

      return;

    }


    try {

      const response = await fetch(
        `${API}/progress/`,
        {
          method: "POST",

          headers: authHeaders,

          body: JSON.stringify({

            task:
              Number(progressTask),

            date:
              new Date()
                .toISOString()
                .split("T")[0],

            progress_percentage:
              Number(progressPercentage),

            description:
              progressDescription,

            blocker:
              progressBlocker

          })
        }
      );


      const data = await response.json();


      if (!response.ok) {

        alert(
          data.detail ||
          data.non_field_errors?.[0] ||
          "Failed to submit progress"
        );

        return;

      }


      alert(
        "Daily progress submitted successfully"
      );


      setProgressTask("");

      setProgressPercentage(0);

      setProgressDescription("");

      setProgressBlocker("");


      loadProgress();

    } catch (error) {

      console.error(error);

      alert(
        "Cannot connect to backend"
      );

    }

  };


  if (!token) {

    return (

      <div
        style={{
          maxWidth: "400px",
          margin: "100px auto",
          padding: "30px",
          border: "1px solid #ddd",
          borderRadius: "10px"
        }}
      >

        <h1>
          Team Management System
        </h1>


        <h2>
          Login
        </h2>


        <form
          onSubmit={handleLogin}
        >

          <input
            type="text"
            placeholder="Username"
            value={loginUsername}
            onChange={(e) =>
              setLoginUsername(
                e.target.value
              )
            }
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px"
            }}
          />


          <input
            type="password"
            placeholder="Password"
            value={loginPassword}
            onChange={(e) =>
              setLoginPassword(
                e.target.value
              )
            }
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px"
            }}
          />


          <button
            type="submit"
            style={{
              padding: "10px 20px"
            }}
          >

            Login

          </button>

        </form>

      </div>

    );

  }


  return (

    <div
      style={{
        maxWidth: "1200px",
        margin: "30px auto",
        padding: "20px",
        fontFamily: "Arial"
      }}
    >

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px"
        }}
      >

        <div>

          <h1>
            Team Management System
          </h1>

          <p>
            Welcome, <b>{username}</b>
          </p>

          {isStaff && (
            <p>
              <b>Admin</b>
            </p>
          )}

        </div>


        <button
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>


      {/* TEAMS */}

      <section
        style={{
          border: "1px solid #ddd",
          padding: "20px",
          marginBottom: "30px",
          borderRadius: "10px"
        }}
      >

        <h2>
          Teams
        </h2>


        {isStaff && (

          <form
            onSubmit={createTeam}
            style={{
              marginBottom: "25px"
            }}
          >

            <h3>
              Create Team
            </h3>


            <input
              type="text"
              placeholder="Team name"
              value={teamName}
              onChange={(e) =>
                setTeamName(e.target.value)
              }
              style={{
                padding: "8px",
                marginRight: "10px"
              }}
            />


            <input
              type="text"
              placeholder="Description"
              value={teamDescription}
              onChange={(e) =>
                setTeamDescription(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                marginRight: "10px"
              }}
            />


            <button type="submit">
              Create Team
            </button>

          </form>

        )}


        {teams.length === 0 ? (

          <p>
            No teams found.
          </p>

        ) : (

          teams.map((team) => (

            <div
              key={team.id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "8px"
              }}
            >

              <h3>
                {team.name}
              </h3>

              <p>
                {team.description}
              </p>


              <h4>
                Members
              </h4>


              {team.members.length === 0 ? (

                <p>
                  No members
                </p>

              ) : (

                <ul>

                  {team.members.map(
                    (member) => (

                      <li key={member.id}>

                        {member.username}


                        {isStaff && (

                          <button
                            onClick={() =>
                              removeMember(
                                team.id,
                                member.id
                              )
                            }
                            style={{
                              marginLeft: "10px"
                            }}
                          >

                            Remove

                          </button>

                        )}

                      </li>

                    )
                  )}

                </ul>

              )}


              {isStaff && (

                <div
                  style={{
                    marginTop: "15px"
                  }}
                >

                  <select
                    defaultValue=""
                    onChange={(e) =>
                      addMember(
                        team.id,
                        e.target.value
                      )
                    }
                  >

                    <option value="">
                      Add member...
                    </option>


                    {users
                      .filter(
                        (user) =>
                          !team.members.some(
                            (member) =>
                              member.id ===
                              user.id
                          )
                      )
                      .map((user) => (

                        <option
                          key={user.id}
                          value={user.id}
                        >
                          {user.username}
                        </option>

                      ))}

                  </select>

                </div>

              )}

            </div>

          ))

        )}

      </section>


      {/* PROJECTS */}

      <section
        style={{
          border: "1px solid #ddd",
          padding: "20px",
          marginBottom: "30px",
          borderRadius: "10px"
        }}
      >

        <h2>
          Projects
        </h2>


        {isStaff && (

          <form
            onSubmit={createProject}
          >

            <input
              type="text"
              placeholder="Project name"
              value={projectName}
              onChange={(e) =>
                setProjectName(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            />


            <input
              type="text"
              placeholder="Description"
              value={projectDescription}
              onChange={(e) =>
                setProjectDescription(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            />


            <select
              value={projectTeam}
              onChange={(e) =>
                setProjectTeam(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            >

              <option value="">
                Select Team
              </option>


              {teams.map((team) => (

                <option
                  key={team.id}
                  value={team.id}
                >
                  {team.name}
                </option>

              ))}

            </select>


            <input
              type="date"
              value={projectStartDate}
              onChange={(e) =>
                setProjectStartDate(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            />


            <select
              value={projectStatus}
              onChange={(e) =>
                setProjectStatus(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            >

              <option value="PLANNING">
                Planning
              </option>

              <option value="ACTIVE">
                Active
              </option>

              <option value="COMPLETED">
                Completed
              </option>

            </select>


            <button type="submit">
              Create Project
            </button>

          </form>

        )}


        <div
          style={{
            marginTop: "20px"
          }}
        >

          {projects.map((project) => (

            <div
              key={project.id}
              style={{
                border: "1px solid #ccc",
                padding: "12px",
                marginBottom: "10px"
              }}
            >

              <h3>
                {project.name}
              </h3>

              <p>
                {project.description}
              </p>

              <p>
                Status: {project.status}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* TASKS */}

      <section
        style={{
          border: "1px solid #ddd",
          padding: "20px",
          marginBottom: "30px",
          borderRadius: "10px"
        }}
      >

        <h2>
          Tasks
        </h2>


        {isStaff && (

          <form
            onSubmit={createTask}
          >

            <input
              type="text"
              placeholder="Task title"
              value={taskTitle}
              onChange={(e) =>
                setTaskTitle(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            />


            <input
              type="text"
              placeholder="Description"
              value={taskDescription}
              onChange={(e) =>
                setTaskDescription(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            />


            <select
              value={taskProject}
              onChange={(e) =>
                setTaskProject(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            >

              <option value="">
                Select Project
              </option>


              {projects.map((project) => (

                <option
                  key={project.id}
                  value={project.id}
                >

                  {project.name}

                </option>

              ))}

            </select>


            <select
              value={taskAssignee}
              onChange={(e) =>
                setTaskAssignee(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            >

              <option value="">
                Assign Member
              </option>


              {users.map((user) => (

                <option
                  key={user.id}
                  value={user.id}
                >

                  {user.username}

                </option>

              ))}

            </select>


            <select
              value={taskPriority}
              onChange={(e) =>
                setTaskPriority(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            >

              <option value="LOW">
                Low
              </option>

              <option value="MEDIUM">
                Medium
              </option>

              <option value="HIGH">
                High
              </option>

            </select>


            <select
              value={taskStatus}
              onChange={(e) =>
                setTaskStatus(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            >

              <option value="TODO">
                To Do
              </option>

              <option value="IN_PROGRESS">
                In Progress
              </option>

              <option value="COMPLETED">
                Completed
              </option>

            </select>


            <input
              type="date"
              value={taskDeadline}
              onChange={(e) =>
                setTaskDeadline(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            />


            <button type="submit">
              Create Task
            </button>

          </form>

        )}


        <div
          style={{
            marginTop: "25px"
          }}
        >

          {tasks.length === 0 ? (

            <p>
              No tasks found.
            </p>

          ) : (

            tasks.map((task) => (

              <div
                key={task.id}
                style={{
                  border: "1px solid #ccc",
                  padding: "15px",
                  marginBottom: "10px",
                  borderRadius: "8px"
                }}
              >

                <h3>
                  {task.title}
                </h3>

                <p>
                  {task.description}
                </p>

                <p>
                  Priority: {task.priority}
                </p>

                <p>
                  Assigned to:{" "}
                  {task.assigned_to_username ||
                    "Not assigned"}
                </p>

                <p>
                  Deadline:{" "}
                  {task.deadline ||
                    "No deadline"}
                </p>


                <select
                  value={task.status}
                  onChange={(e) =>
                    updateTaskStatus(
                      task.id,
                      e.target.value
                    )
                  }
                >

                  <option value="TODO">
                    To Do
                  </option>

                  <option value="IN_PROGRESS">
                    In Progress
                  </option>

                  <option value="COMPLETED">
                    Completed
                  </option>

                </select>


                {isStaff && (

                  <button
                    onClick={() =>
                      deleteTask(task.id)
                    }
                    style={{
                      marginLeft: "10px"
                    }}
                  >

                    Delete

                  </button>

                )}

              </div>

            ))

          )}

        </div>

      </section>


      {/* DAILY PROGRESS */}

      <section
        style={{
          border: "1px solid #ddd",
          padding: "20px",
          marginBottom: "30px",
          borderRadius: "10px"
        }}
      >

        <h2>
          {isStaff
            ? "Team Daily Progress"
            : "My Daily Progress"}
        </h2>


        {!isStaff && (

          <form
            onSubmit={submitProgress}
          >

            <h3>
              Submit Today's Progress
            </h3>


            <select
              value={progressTask}
              onChange={(e) =>
                setProgressTask(
                  e.target.value
                )
              }
              style={{
                padding: "8px",
                margin: "5px"
              }}
            >

              <option value="">
                Select Your Task
              </option>


              {tasks
                .filter(
                  (task) =>
                    task.assigned_to ===
                    user?.id
                )
                .map((task) => (

                  <option
                    key={task.id}
                    value={task.id}
                  >

                    {task.title}

                  </option>

                ))}

            </select>


            <br />


            <label>
              Progress:{" "}
              <b>
                {progressPercentage}%
              </b>
            </label>


            <br />


            <input
              type="range"
              min="0"
              max="100"
              value={progressPercentage}
              onChange={(e) =>
                setProgressPercentage(
                  e.target.value
                )
              }
              style={{
                width: "300px"
              }}
            />


            <br />


            <textarea
              placeholder="What did you complete today?"
              value={progressDescription}
              onChange={(e) =>
                setProgressDescription(
                  e.target.value
                )
              }
              rows="4"
              style={{
                width: "100%",
                maxWidth: "600px",
                padding: "8px",
                marginTop: "10px"
              }}
            />


            <br />


            <textarea
              placeholder="Any blocker? (Optional)"
              value={progressBlocker}
              onChange={(e) =>
                setProgressBlocker(
                  e.target.value
                )
              }
              rows="3"
              style={{
                width: "100%",
                maxWidth: "600px",
                padding: "8px",
                marginTop: "10px"
              }}
            />


            <br />


            <button
              type="submit"
              style={{
                marginTop: "10px",
                padding: "10px 20px"
              }}
            >

              Submit Today's Progress

            </button>

          </form>

        )}


        <div
          style={{
            marginTop: "25px"
          }}
        >

          <h3>
            Progress History
          </h3>


          {progress.length === 0 ? (

            <p>
              No progress updates yet.
            </p>

          ) : (

            progress.map((item) => (

              <div
                key={item.id}
                style={{
                  border: "1px solid #ccc",
                  padding: "15px",
                  marginBottom: "10px",
                  borderRadius: "8px"
                }}
              >

                <h4>
                  {item.task_title}
                </h4>


                {isStaff && (

                  <p>
                    <b>
                      Member:
                    </b>{" "}
                    {item.username}
                  </p>

                )}


                <p>
                  <b>
                    Date:
                  </b>{" "}
                  {item.date}
                </p>


                <p>
                  <b>
                    Progress:
                  </b>{" "}
                  {item.progress_percentage}%
                </p>


                <p>
                  <b>
                    Update:
                  </b>{" "}
                  {item.description}
                </p>


                {item.blocker && (

                  <p>
                    <b>
                      Blocker:
                    </b>{" "}
                    {item.blocker}
                  </p>

                )}

              </div>

            ))

          )}

        </div>

      </section>

    </div>

  );

}


export default App;
