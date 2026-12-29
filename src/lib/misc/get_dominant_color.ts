import { getColor } from "colorthief"

// colorthief can only read local files and buffers, so the image has to be downloaded first
export default async function getDominantColor(imageUrl: string) {
    const res = await fetch(imageUrl)
    if (!res.ok) throw new Error(`Unable to download the image (status ${res.status})`)

    const color = await getColor(Buffer.from(await res.arrayBuffer()))
    return color ? color.array() : null
}
