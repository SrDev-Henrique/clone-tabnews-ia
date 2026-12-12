const nomes = ["Filipe", "Renata", "Oliver", "Lili", "Miki", "Henrique"];

export default function Home() {
  return (
    <ul>
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
