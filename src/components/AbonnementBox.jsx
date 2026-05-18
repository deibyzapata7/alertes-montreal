function AbonnementBox() {
  function handleClick() {
    alert("Cette fonctionnalité n'est pas encore disponible.");
  }

  return (
    <div className="abonnement-box">
      <h3>S'abonner aux alertes</h3>
      <p>
        Pour recevoir des avis et alertes par courriel ou texto, vous devez
        avoir créé un compte.   
      </p>

      <button onClick={handleClick} className="btn-abonner">
        M'abonner
      </button>
    </div>
  );
}

export default AbonnementBox;
