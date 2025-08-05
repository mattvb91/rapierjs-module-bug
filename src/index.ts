import { Vector3, World, init } from '@dimforge/rapier3d-compat'

init().then(() => {
    const world = new World(new Vector3(0, -9.8, 0))

    console.log("it worked")
})