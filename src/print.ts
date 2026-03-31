import Chalk from "chalk"

export function printTitle(title: string) {
    const len = title.length
    console.info()
    console.info(Chalk.bgCyanBright(" ".repeat(len + 2)))
    console.info(Chalk.bgCyanBright.black.bold(` ${title} `))
    console.info(Chalk.bgCyanBright(" ".repeat(len + 2)))
    console.info()
}

export function printError(message: string, more?: unknown) {
    console.error(Chalk.bgRed.white.bold(message))
    if (more !== undefined) {
        console.error(Chalk.red(typeof more === "string" ? more : JSON.stringify(more, null, 2)))
    }
}

export function printAction(name: string, param: string) {
    console.log(Chalk.yellowBright.bold(name), param)
}