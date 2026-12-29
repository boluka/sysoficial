interface InputComponent {
    type: string,
    ref?: React.Ref<HTMLInputElement>,
    erro?: string,
    width?: string;
    height?: string
    styles?: string
    onChange?: any;
    value?: any;
    placeholder?: string
}

export default function InputComponentForm({ref, type, erro, onChange, value, width, height, placeholder, styles, ...rest}:InputComponent) {

    return (
        <input ref={ref} type={type} className={`outline-0 ${width} ${height} border p-0.5 rounded-[5px] border-amarelo-escuro bg-cinza-escuro text-white min-w-0 text-sm indent-1 focus-within:ring-1 focus-within:ring-ring focus-within:border-ring/50 transition-all duration-100 ${styles} ${erro && 'border-red-500'} ` } onChange={onChange} value={value} placeholder={placeholder} min='0' {...rest} autoComplete="off"/>
    )
}