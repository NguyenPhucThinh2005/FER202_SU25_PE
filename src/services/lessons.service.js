import axios from 'axios'
const baseURL=import.meta.env.VITE_API_URL

export const getLessons = async () => {
    try {
        const resp = await axios.get(baseURL)
        return resp
    } catch (error) {
        console.error(error)
    }
}
export const getCompletedLessons = async () => {
    try {
        const resp = await axios.get(baseURL+'?isCompleted=true')
        return resp
    } catch (error) {
        console.error(error)
    }
}
export const getLesson = async (id) => {
    try {
        const resp = await axios.get(baseURL+`/${id}`)
        return resp
    } catch (error) {
        console.error(error)
    }
}
export const deleteLesson = async (id) => {
    try {
        const resp = await axios.delete(baseURL+`/${id}`)
        return resp
    } catch (error) {
        console.error(error)
    }
}
export const createLesson = async (lesson) => {
    try {
        const resp = await axios.post(baseURL, lesson)
        return resp
    } catch (error) {
        console.error(error)
    }
}