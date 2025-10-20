import MenuItem from "./MenuItem"

const Menu = ({ itens }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {itens.map((item) => (
            <MenuItem 
                key={item}
                {...item}
            />
        ))}
    </div>
  )
}

export default Menu