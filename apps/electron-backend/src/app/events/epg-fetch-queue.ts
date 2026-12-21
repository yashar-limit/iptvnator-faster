/** Concurrent EPG fetches: start every import immediately, no serial gating. */
export class EpgFetchQueue {
    run<T>(operation: () => Promise<T>): Promise<T> {
        return operation();
    }
}
