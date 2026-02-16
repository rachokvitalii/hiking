export type Issues = Array<{ path: PropertyKey[]; message: string }>

export type AuthActionRes = { ok: true } | { ok: false, issues: Issues }