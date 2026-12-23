import { useContext } from "react";
import { useParams } from "react-router-dom";
import { LanguageContext } from "../components/Language";
import { localizeProject } from "../utils/localizeProject";
import projectData from "../data/projectdata.json";
import projectDataEn from "../data/projectdata.en.json";
import projectDataEigen from "../data/projectdata_eigen.json";
import projectDataEigenEn from "../data/projectdata_eigen.en.json";
import ProjectHeader from "../components/projects/ProjectHeader";
import ProjectInfo from "../components/projects/ProjectInfo";
import ProjectGallery from "../components/projects/ProjectGallery";
import ProjectMechanics from "../components/projects/ProjectMechanics";
import ProjectDatabase from "../components/projects/ProjectDatabase";
import ProjectPrevNext from "../components/projects/ProjectPrevNext";
import NotFound from "./NotFound";
import Seo from "../components/Seo";
import { TraceDivider } from "../components/Decor.jsx";
import { siteConfig } from "../siteConfig";

export default function ProjectPage() {
    const { projectId } = useParams();
    const { lang } = useContext(LanguageContext);

    // Beide bestanden blijven gescheiden; hier worden ze alleen voor de prev/next-lijst samengevoegd
    const allProjects = {
        projects: [
            ...projectData.projects.map((p) => localizeProject(p, lang, projectDataEn)),
            ...projectDataEigen.projects.map((p) => localizeProject(p, lang, projectDataEigenEn)),
        ],
    };
    const project = allProjects.projects.find(p => p.id === projectId);

    if (!project) {
        return <NotFound />;
    }

    // Find previous and next projects (with looping)
    const currentIndex = allProjects.projects.findIndex(p => p.id === projectId);
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : allProjects.projects.length - 1;
    const nextIndex = currentIndex < allProjects.projects.length - 1 ? currentIndex + 1 : 0;
    
    const previousProject = { 
        title: allProjects.projects[previousIndex].title, 
        url: `/projects/${allProjects.projects[previousIndex].id}` 
    };
    const nextProject = { 
        title: allProjects.projects[nextIndex].title, 
        url: `/projects/${allProjects.projects[nextIndex].id}` 
    };

    return (
        <div>
            <Seo
                title={`${project.title} | ${siteConfig.name}`}
                description={project.tagline}
            />
            <ProjectHeader project={project} />
            <ProjectInfo project={project} />
            {project.database && (
                <>
                    <TraceDivider />
                    <ProjectDatabase project={project} />
                </>
            )}
            {project.mechanics?.length > 0 && <TraceDivider />}
            <div className="mt-8">
                <ProjectMechanics project={project} />
            </div>
            <TraceDivider />
            <ProjectGallery project={project} />
            <ProjectPrevNext previous={previousProject} next={nextProject} />
        </div>   
    );   
}
