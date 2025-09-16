import { QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";

const LearnReactQuery = () => {

    
    return(

        <>

        <QueryClientProvider client={qc}>
            <div>
                <p>Post LIst</p>
            </div>
        </QueryClientProvider>
        </>
    )
}

export default LearnReactQuery;