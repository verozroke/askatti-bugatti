const LINK = /(https?:|www\.|t\.me|<|\b[\w-]+\.(com|ru|net|org|io|kz|me|xyz|top|site|online|shop|info|biz)\b)/i

const clean = (value) => String(value ?? '')
    // Control characters and characters that turn text around
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

// A guestbook entry, or the reason it isn't one
export const parseEntry = (body) => {
    const name = clean(body?.name)
    const text = clean(body?.text)
    if (!name || !text) return { error: 'empty' }
    if (name.length > 40 || text.length > 200) return { error: 'long' }
    if (LINK.test(name) || LINK.test(text)) return { error: 'link' }
    return { name, text }
}

// The hidden field is filled in by robots, and nobody writes a message in two seconds
export const looksLikeRobot = (body) => Boolean(body?.website) || !(Number(body?.spent) >= 2000)
