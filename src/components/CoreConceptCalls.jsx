import CoreConcept from "./CoreConcept"
import { CORE_CONCEPTS } from "../data.js"

export default function CoreConceptCalls(){
    return (
        <>
           {CORE_CONCEPTS.map((CoreConceptItem, index) =>(
            <CoreConcept {...CoreConceptItem} />   
           ))}       
        </>
    )
}