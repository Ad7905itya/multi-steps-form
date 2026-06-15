export default function Labels({ labelName, name, Value, onChange, placeHolder, error }) {
    const isError = error[name]?.isError;
    const errorMessage = error[name]?.message1;

    return (
        <label
            htmlFor={name}
            className="px-4 text-(--Blue-950) font-bold flex flex-col w-lg mt-4 gap-1"
        >
            <div className="flex justify-between items-center w-full">
                <span>{labelName}</span>
                {isError && <span className="text-red-500 font-bold text-sm">{errorMessage}</span>}
            </div>
            <input
                className={`border outline-(--Purple-600) placeholder:text-(--Grey-500) focus:border-(--Blue-950) py-2 px-3 rounded-lg ${isError ? 'border-red-500' : 'border-(--Grey-500)'}`}
                type="text"
                name={name}
                id={name}
                value={Value}
                onChange={onChange}
                placeholder={placeHolder}
                autoComplete="on"
            />
        </label>
    )
}
