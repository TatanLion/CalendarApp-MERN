import { parseISO } from "date-fns";

export const convertEventsToDateEvents = ( events = [] ) => {

    return events.map( e => {
        const start = parseISO( e.start );
        const end = parseISO( e.end );

        return {
            ...e,
            start,
            end
        }
    });
}