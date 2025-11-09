import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initalValue: T) {
    const [value, setValue] = useState<T>(() => {
        const saved = localStorage.getItem(key)
        return saved ? JSON.parse(saved) : initalValue
    })
    useEffect(()=> {
        localStorage.setItem(key, JSON.stringify(value));

    }, [key, value])
    return [value, setValue] as const
}