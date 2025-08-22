export default function Layout(props){
    const {children} = props
    const header = (
        <header>
            <h1 className="text-gradient">50PlusFit</h1>
            <p><strong>The 30 Simple Workouts Program for Prime Gen</strong></p>
        </header>
    )

    const footer=(
        <footer>
            <p>Built by <a href="" target="_blank"></a><br />Styled with <a href="">FantaCSS</a></p>
        </footer>
    )

    return(
        <>
            {header}
            {children}
            {footer}
        </>
    )
}