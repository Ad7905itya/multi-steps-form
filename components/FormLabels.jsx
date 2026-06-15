import Labels from "@/components/Labels";

export default function FormLabels({ Label, formData, error, handleChange, setError }) {

    return (
        <div className="mt-4">
            {Label.map(({ name, labelName, placeHolder }, idx) =>
                <Labels key={idx} Value={formData[name] ?? ''} name={name} setError={setError} error={error} labelName={labelName} onChange={handleChange} placeHolder={placeHolder} />)}

        </div>
    )
}