
import Person from "./components/Person";
import Partner from "./components/Partner";
import Extra from "./components/Extra";
import Children from "./components/Children";
import useDocument from "./useDocument";
export default function Index({ goToNextStep, goToOverview, documentStep }: any) {
    const { goToNextDocumentStep } = useDocument()
    return <section className="p-4">
        {documentStep === 1 && <Person goToNextStep={goToNextStep} goToNextDocumentStep={goToNextDocumentStep} goToOverview={goToOverview} />}
        {documentStep === 2 && <Extra goToOverview={goToOverview} />}
        {documentStep === 3 && <Partner goToOverview={goToOverview} />}
        {documentStep === 4 && <Children goToOverview={goToOverview} />}

    </section>
}
