import NewProject from "./components/NewProject.jsx";
import ProjectSideBar from "./components/ProjectSideBar.jsx";
import NoProjectSelected from "./components/NoProjectSelected.jsx";
import SelectedProject from "./components/SelectedProject.jsx";

import { useEffect, useState } from "react";
import { supabase } from "../supabase.js";

function App() {
  //состояние всего проекта
  //selectedProjectId 3 вида undefined, null, id
  const [projectsState, setProjectsState] = useState({
    selectedProjectId: undefined,
    projects: [],
    tasks: [],
  });

  //Загрузка из базы данных проектов
  useEffect(() => {
    async function loadData() {
      let { data, error } = await supabase.from("Projects").select("*");
      if (error) {
        console.error(error);
      }
      setProjectsState((prevState) => {
        return { ...prevState, projects: data };
      });
    }
    loadData();
  }, []);

  //когда нажимаем на кнопку addTask (app -> selectedProject -> tasks -> newTask)
  //обновляет состояние проекта
  //и добавляет задачу в состояние
  function handleAddTask(text) {
    setProjectsState((prevState) => {
      const taskId = Math.random();

      const newTask = {
        text: text,
        projectId: prevState.selectedProjectId,
        id: taskId,
      };

      return {
        ...prevState,
        tasks: [newTask, ...prevState.tasks],
      };
    });
  }

  function handleDeleteTask(id) {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        tasks: prevState.tasks.filter((task) => task.id !== id),
      };
    });
  }

  //при нажатии на кнопку создать проект
  function handleStartAddProject() {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: null,
      };
    });
  }

  //при нажатии на кнопку cancel

  function handleCancelAddProject() {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: undefined,
      };
    });
  }

  //при нажатии на кнопку save
  async function handleAddProject(projectData) {
    const { error } = await supabase.from("Projects").insert({
      title: projectData.title,
      description: projectData.description,
      dueDate: projectData.dueDate,
    });

    if (error) {
      console.error(error);
    }

    setProjectsState((prevState) => {
      const projectId = Math.random();

      const newProject = {
        ...projectData,
        id: projectId,
      };

      return {
        ...prevState,
        selectedProjectId: undefined,
        projects: [...prevState.projects, newProject],
      };
    });
  }

  //при выборе проекта
  function handleSelectProject(id) {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: id,
      };
    });
  }

  //удаление выбранного проекта
  async function handleDeleteProject() {
    const id = projectsState.selectedProjectId;

    await supabase.from("Projects").delete().eq("id", id);

    setProjectsState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: undefined,
        projects: prevState.projects.filter(
          (project) => project.id !== prevState.selectedProjectId
        ),
      };
    });
  }

  //Находим выбранный проект
  const selectedProject = projectsState.projects.find(
    (project) => project.id === projectsState.selectedProjectId
  );

  //отображение правой части приложения 3 вида SelectedProject NewProject NoProjectSelected
  let content = (
    <SelectedProject
      onAddTask={handleAddTask}
      onDeleteTask={handleDeleteTask}
      onDelete={handleDeleteProject}
      project={selectedProject}
      tasks={projectsState.tasks}
    />
  );

  if (projectsState.selectedProjectId === null) {
    content = (
      <NewProject onAdd={handleAddProject} onCancel={handleCancelAddProject} />
    );
  } else if (projectsState.selectedProjectId === undefined) {
    content = <NoProjectSelected onStartAddProject={handleStartAddProject} />;
  }

  console.log(projectsState);

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectSideBar
        projects={projectsState.projects}
        onStartAddProject={handleStartAddProject}
        onSelectProject={handleSelectProject}
        selectedProjectId={projectsState.selectedProjectId}
      />
      {content}
    </main>
  );
}

export default App;
