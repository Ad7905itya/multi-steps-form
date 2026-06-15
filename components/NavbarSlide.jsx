'use client'

import {  useContext, useEffect, useState } from "react";
import FormSteps from "./FormSteps";
import { navSlide } from "@/contexts/navSlide";

export default function NavbarSlide() {
    const [Data, setData] = useState([]);
    const { activeStep } = useContext(navSlide);
    useEffect(() => {
        async function fetchData() {
            const res = await fetch('/api/steps');
            const steps = await res.json();
            setData(steps);
        };

        fetchData();
    }, [])

    return (
        <aside className="flex flex-col gap-6 bg-[url(/assets/images/bg-sidebar-desktop.svg)] bg-cover bg-no-repeat bg-center m-4 p-5 pt-12 rounded-lg w-60">
            {Data.map(({ id, content }) => <FormSteps key={id} step={id} Active={id === activeStep} content={content} />)}
        </aside>
    )
}   
