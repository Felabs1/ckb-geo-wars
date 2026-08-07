export function pickNewerFoundState(best, candidate) {
    if (!candidate)
        return best;
    if (!best || candidate.state.ts > best.state.ts)
        return candidate;
    return best;
}
