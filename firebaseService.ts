import { db } from './firebaseConfig';
import { collection, query, where, getDocs, QueryConstraint } from 'firebase/firestore';
import { QueryFilter } from './types';

// Generic function to get all documents from a collection
export const getCollectionData = async <T>(collectionName: string): Promise<T[]> => {
    try {
        const querySnapshot = await getDocs(collection(db, collectionName));
        const data: T[] = [];
        querySnapshot.forEach((doc) => {
            // Make sure to include the document ID
            data.push({ id: doc.id, ...doc.data() } as T & { id: string });
        });
        return data;
    } catch (error) {
        console.error(`Error fetching collection ${collectionName}:`, error);
        // In a real app, you might want to handle this more gracefully
        // For now, we return an empty array and log the error.
        return [];
    }
};

// Function to run a dynamic query based on SmithAction parameters
export const runQuery = async <T>(collectionName: string, filters?: QueryFilter[]): Promise<T[]> => {
    try {
        const collectionRef = collection(db, collectionName);
        let q;
        
        if (filters && filters.length > 0) {
            // Build the query constraints from the filters array
            const constraints: QueryConstraint[] = filters.map(f => where(f.field, f.op, f.value));
            q = query(collectionRef, ...constraints);
        } else {
            // If no filters, query the whole collection
            q = query(collectionRef);
        }

        const querySnapshot = await getDocs(q);
        const results: T[] = [];
        querySnapshot.forEach((doc) => {
            results.push({ id: doc.id, ...doc.data() } as T & { id: string });
        });
        return results;
    } catch (error) {
        console.error(`Error running query on ${collectionName}:`, error);
        return [];
    }
};

// Re-export the QueryFilter type for convenience
export type { QueryFilter };
