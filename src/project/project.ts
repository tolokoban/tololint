import Path from "node:path"
import { Directory, Project as TsMorphProject } from "ts-morph"
import { printAction } from "../print"

type ProjectFile = {
    type: "file"
    name: string
    path: string
}

type ProjectDirectory = {
    type: "dir"
    name: string
    path: string
    children: (ProjectDirectory | ProjectFile)[]
}

export class Project {
    private readonly project: TsMorphProject
    private readonly root: ProjectDirectory = {
        type: "dir",
        name: ".",
        children: []
    }

    constructor(public readonly tsconfigPath: string) {
        printAction("Parsing tsconfig.json:", tsconfigPath)
        this.root.path = Path.dirname(tsconfigPath)
        this.project = new TsMorphProject({ tsConfigFilePath: tsconfigPath })
        for (const dir of this.project.getRootDirectories()) {
            this.addDirectory(this.root, dir)
        }
    }

    private addDirectory(root: ProjectDirectory, dir: Directory) {
        for (const child of dir.getDirectories()) {
            const item: ProjectDirectory = {
                type: "dir",
                name: child.getBaseName(),
                path: Path.resolve(Path.resolve(child.getPath())),
                children: []
            }
            root.children.push(item)
            this.addDirectory(item, child)
        }
    }

    listFiles() {
        console.log(JSON.stringify(this.root, null, 2))
    }
}