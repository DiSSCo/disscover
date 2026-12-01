/* Import services */
import apiClient from "services/apiClient";

/**
 * Service that retrieves all digital specimens or based on searchfilters through the apiClient
 * Takes pageSize, pageNumber and searchFilters as a parameter object
 * @returns An array with digital specimen objects
 */
export const getDigitalSpecimens = async ({ pageSize, pageNumber = 1, searchString }:
    { searchString?: string, pageSize: number, pageNumber?: number }
) => {

    try {
        /* Call service and wait for response */
        const response = await apiClient.get(`digital-specimen/v1/search${searchString}`, {
            params: {
                pageSize,
                pageNumber
            }
        });

        /* Throw error if response is not as expected */
        if(!response.data?.data) {
            throw new Error('Incorrect response format');
        }

        /* Return response data */
        return response.data;
    } catch (error) {
        /* If error, throw error with generic error message */
        console.error('Error fetching digital specimens:', error);

        /* Rethrow error for useQuery */
        throw error;
    }
}