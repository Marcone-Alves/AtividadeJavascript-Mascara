function mascara_cep ()
        {
           //limitador
         var cep = document.getElementById("CEP-txt").value

            cep = cep.slice(0,10) //(pode limitar a quantidade de char na entrada pelo java script)

          document.getElementById("CEP-txt").value = cep

          cep = document.getElementById("CEP-txt").value.slice(0,10)
           
            //máscara
            var cep_formatado = document.getElementById("CEP-txt").value
            
            if (cep_formatado[2]!=".")
            {
                if(cep_formatado[2]!=undefined)
                {
                    document.getElementById("CEP-txt").value = document.getElementById("CEP-txt").value.slice(0,2) + "."+cep_formatado[2];
                }
            }

            if (cep_formatado[6]!="-")
            {
                if(cep_formatado[6]!=undefined)
                {
                    document.getElementById("CEP-txt").value = document.getElementById("CEP-txt").value.slice(0,6) + "-" + cep_formatado[6];
                }
            }

        }

function mascara_cpf (){
           var cpf = document.getElementById("CPF-txt").value

           cpf = cpf.slice(0,14)

         document.getElementById("CPF-txt").value = cpf

         cpf = document.getElementById("CPF-txt").value.slice(0,14)
          
         var cpf_formatado = document.getElementById("CPF-txt").value
            
         if (cpf_formatado[3]!=".")
            {
                if(cpf_formatado[3]!=undefined)
                {
                    document.getElementById("CPF-txt").value = document.getElementById("CPF-txt").value.slice(0,3) + "."+cpf_formatado[3];
                }
            }

            if (cpf_formatado[7]!=".")
                {
                    if(cpf_formatado[7]!=undefined)
                    {
                        document.getElementById("CPF-txt").value = document.getElementById("CPF-txt").value.slice(0,7) + "."+cpf_formatado[7];
                    }
                }

                if (cpf_formatado[11]!="-")
                    {
                        if(cpf_formatado[11]!=undefined)
                        {
                            document.getElementById("CPF-txt").value = document.getElementById("CPF-txt").value.slice(0,11) + "-"+cpf_formatado[11];
                        }
                    }


        }
                
function mascara_telefone ()
        {
         var tel = document.getElementById("TELEFONE-txt").value

          tel=tel.slice(0,14)

          document.getElementById("TELEFONE-txt").value=tel
     tel=document.getElementById("TELEFONE-txt").value.slice(0,10)


            var tel_formatado = document.getElementById("TELEFONE-txt").value
            if (tel_formatado[0]!="(")
            {
                if(tel_formatado[0]!=undefined)
                {
                    document.getElementById("TELEFONE-txt").value="("+tel_formatado[0];
                }
            }

            if (tel_formatado[3]!=")")
            {
                if(tel_formatado[3]!=undefined)
                {
                    document.getElementById("TELEFONE-txt").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
                }
            }

            if (tel_formatado[9]!="-")
            {
                if(tel_formatado[9]!=undefined)
                {
                    document.getElementById("TELEFONE-txt").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
                }
            }
        }

function mascara_cnpj (){
           var cnpj = document.getElementById("CNPJ-txt").value

           cnpj = cnpj.slice(0,18)

         document.getElementById("CNPJ-txt").value = cnpj

         cnpj = document.getElementById("CNPJ-txt").value.slice(0,18)
          
         var cnpj_formatado = document.getElementById("CNPJ-txt").value
            
         if (cnpj_formatado[2]!=".")
            {
                if(cnpj_formatado[2]!=undefined)
                {
                    document.getElementById("CNPJ-txt").value = document.getElementById("CNPJ-txt").value.slice(0,2) + "."+cnpj_formatado[2];
                }
            }

            if (cnpj_formatado[6]!=".")
                {
                    if(cnpj_formatado[6]!=undefined)
                    {
                        document.getElementById("CNPJ-txt").value = document.getElementById("CNPJ-txt").value.slice(0,6) + "."+cnpj_formatado[6];
                    }
                }

                if (cnpj_formatado[10]!="/")
                    {
                        if(cnpj_formatado[10]!=undefined)
                        {
                            document.getElementById("CNPJ-txt").value = document.getElementById("CNPJ-txt").value.slice(0,10) + "/"+cnpj_formatado[10];
                        }
                    }
                

                if (cnpj_formatado[15]!="-")
                    {
                        if(cnpj_formatado[15]!=undefined)
                        {
                            document.getElementById("CNPJ-txt").value = document.getElementById("CNPJ-txt").value.slice(0,15) + "-"+cnpj_formatado[15];
                        }
                    }
                }
                

function mascara_codigo(){
           var codigo = document.getElementById("CODIGO-txt").value

           codigo = codigo.slice(0,20)

         document.getElementById("CODIGO-txt").value = codigo

         codigo = document.getElementById("CODIGO-txt").value.slice(0,20)
          
         var codigo_formatado = document.getElementById("CODIGO-txt").value
            
         if (codigo_formatado[2]!="_")
            {
                if(codigo_formatado[2]!=undefined)
                {
                    document.getElementById("CODIGO-txt").value = document.getElementById("CODIGO-txt").value.slice(0,2) + "_"+codigo_formatado[2];
                }
            }

            if (codigo_formatado[5]!="/")
                {
                    if(codigo_formatado[5]!=undefined)
                    {
                        document.getElementById("CODIGO-txt").value = document.getElementById("CODIGO-txt").value.slice(0,5) + "//"+codigo_formatado[5];
                    }
                }

                if (codigo_formatado[10]!="-")
                    {
                        if(codigo_formatado[10]!=undefined)
                        {
                            document.getElementById("CODIGO-txt").value = document.getElementById("CODIGO-txt").value.slice(0,10) + "-"+codigo_formatado[10];
                        }
                    }
                

                if (codigo_formatado[14]!=".")
                    {
                        if(codigo_formatado[15]!=undefined)
                        {
                            document.getElementById("CODIGO-txt").value = document.getElementById("CODIGO-txt").value.slice(0,14) + "."+codigo_formatado[14];
                        }
                    }

                 if (codigo_formatado[16]!=".")
                    {
                        if(codigo_formatado[16]!=undefined)
                        {
                            document.getElementById("CODIGO-txt").value = document.getElementById("CODIGO-txt").value.slice(0,16) + "."+codigo_formatado[16];
                        }
                    }
                }

function enviar(){
    function abrirModal(enviar) {
    document.getElementById(enviar).style.display = 'block';
}

function fecharModal(enviar) {
    document.getElementById(enviar).style.display = 'none';
}

// Para a tag dialog
document.getElementById('modal-dialog-sucesso').showModal();
}