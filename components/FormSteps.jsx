export default function FormSteps({ step, content, Active }) {
    return (
        <div className="flex items-center gap-5 text-white">
            <div className={`flex justify-center items-center rounded-full text-lg font-bold w-9 h-9 ${Active ? 'bg-(--Blue-200) border-none text-(--Blue-950)' : 'text-white border-(--Grey-500)'} border-2`}>{step}</div>
            <p className="flex flex-col uppercase">
                <b className="text-(--Grey-500) text-xs">step {step}</b>
                <span className="font-bold">{content}</span>
            </p>
        </div>
    )
}
