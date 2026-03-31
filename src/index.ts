import { Project } from "./project/project"
import { getTypescriptConfigFilePath } from "./usage"

function start() {
    const tsconfigPath = getTypescriptConfigFilePath()
    if (!tsconfigPath) return

    const project = new Project(tsconfigPath)
    project.listFiles()
}

start()
