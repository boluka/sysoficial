export default function InputCheckBoxForm ({ref, ...props}:{ref?: React.Ref<HTMLInputElement>}){
    return <input ref={ref} type="checkbox" className="accent-amarelo-claro" {...props} />
}