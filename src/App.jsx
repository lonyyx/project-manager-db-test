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
      let { data: projects, error: errorProject } = await supabase
        .from("Projects")
        .select("*");

      if (errorProject) {
        console.error(errorProject);
      }

      setProjectsState((prevState) => {
        return { ...prevState, projects };
      });
    }
    loadData();
  }, []);

  //когда нажимаем на кнопку addTask (app -> selectedProject -> tasks -> newTask)
  //обновляет состояние проекта
  //и добавляет задачу в состояние
  async function handleAddTask(text) {
    const { data, error } = await supabase
      .from("Tasks")
      .insert({
        projectId: projectsState.selectedProjectId,
        text: text,
      })
      .select()
      .single();

    if (error) {
      console.error(error);
    }

    setProjectsState((prevState) => {
      return {
        ...prevState,
        tasks: [data, ...prevState.tasks],
      };
    });
  }

  async function handleDeleteTask(id) {
    await supabase.from("Tasks").delete().eq("id", id);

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
    const { data, error } = await supabase
      .from("Projects")
      .insert({
        title: projectData.title,
        description: projectData.description,
        dueDate: projectData.dueDate,
      })
      .select()
      .single();

    if (error) {
      console.error(error);
    }

    setProjectsState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: undefined,
        projects: [...prevState.projects, data],
      };
    });
  }

  //при выборе проекта
  async function handleSelectProject(id) {
    let { data } = await supabase.from("Tasks").select("*").eq("projectId", id);

    setProjectsState((prev) => {
      return {
        ...prev,
        selectedProjectId: id,
        tasks: data || [],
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
