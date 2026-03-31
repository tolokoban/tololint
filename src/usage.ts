import { argv, exit } from 'node:process'
import FS from "node:fs"
import Path from "node:path"

import { printError, printTitle } from "./print"

export function getTypescriptConfigFilePath() {
    printTitle("tololint v0.1.0")
    const args = argv.slice(2)
    if (args.length !== 1) return usage()

    const path1 = Path.resolve(args[0])
    const path2 = Path.resolve(path1, "tsconfig.json")
    const [tsconfig] = [path2, path1].filter(path => {
        if (!FS.existsSync(path)) return false

        const stat = FS.statSync(path)
        return stat.isFile()
    })
    if (!tsconfig) {
        printError("This file or folder does not exist!", `${path1}\n${path2}`)
        exit(2)
    }

    return tsconfig
}

function usage() {
    console.log("Il faut un et un seul argument: le tsconfig.json")
    exit(1)
}