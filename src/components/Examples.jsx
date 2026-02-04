export default function Examples({children, onSelect}) {
    
    return (
        <li><button onClick={onSelect}>{children}</button></li>
    )
}