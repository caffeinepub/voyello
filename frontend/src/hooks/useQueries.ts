import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

// This file is intentionally minimal as feature-specific hooks
// are organized in their respective feature directories:
// - frontend/src/features/profile/useProfile.ts
// - frontend/src/features/rides/useRides.ts

// Example query hook structure for reference
export function useExampleQuery() {
    const { actor, isFetching } = useActor();

    return useQuery({
        queryKey: ['example'],
        queryFn: async () => {
            if (!actor) return null;
            // Add your query logic here
            return null;
        },
        enabled: !!actor && !isFetching
    });
}
