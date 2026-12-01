/* Import dependencies */
import apiClient from "services/apiClient";

export const getDigitalSpecimenSearchTermAggregations = async ({ searchFilterName, value }:
    { searchFilterName: string, value: string }
) => {
    try {
        /* Call service and wait for response */
        const response = await apiClient.get('/digital-specimen/v1/searchTermValue', {
            params: {
                    term: searchFilterName,
                    value: value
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