document.addEventListener('DOMContentLoaded', function() {
    const botaoLogin = document.getElementById("meuBotao");
    if (botaoLogin) {
        botaoLogin.addEventListener('click', function() {
            const email = prompt("Por favor, digite seu e-mail:");
            const senha = prompt("Por favor, digite sua senha:");
            if (email && senha) {
               
                alert(`Login realizado!\nE-mail: ${email}\nSenha: ${senha}`);
            } else {
                
                alert("O preenchimento do e-mail ou senha foi cancelado ou incompleto.");
            }
        });
    }
});
// registrar
document.addEventListener ('DOMContentLoaded', function(){
    const Junte = document.getElementById ("registrar");
    if (Junte) {
        Junte.addEventListener('click', function() {
            const nome = prompt ("Digite seu nome:");
            const email = prompt ("Digite seu e-mail:");
            const senha = prompt ("Digite uma senha 'forte!': ");
            if (nome && email && senha){
                alert(`Registro realizado! \n Email: ${email} \nsenha: ${senha}`);
            }
            else{
                alert ("O cadastro do usuario foi imcompleto ou cancelado!");
            }
        })
    }
})
// COMPRAR
document.addEventListener ('DOMContentLoaded', 
    function() {
        const cart = document.getElementById ("button");
        if (cart) {
            cart.addEventListener('click', function (){
                if (cart){
                    alert (`Seu produto foi adicionado ao carrinho!`);
                }
            })
        }
    }
)
