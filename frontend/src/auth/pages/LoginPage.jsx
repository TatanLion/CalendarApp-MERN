
import { useEffect } from 'react';
import { useAuthStore, useForm } from '../../hooks';
import './LoginPage.css';
import Swal from 'sweetalert2';

const loginFormFields = {
    loginEmail: '',
    loginPassword: ''
}

const registerFormFields = {
    registerName: '',
    registerEmail: '',
    registerPassword: '',
    registerPassword2: ''
}

export const LoginPage = () => {

    //* Hooks alternativa a thunks
    const { startLogin, errorMessage, startRegister } = useAuthStore();

    const { loginEmail, loginPassword, onInputChange: onLoginInputChange } = useForm( loginFormFields );
    const { registerName, registerEmail, registerPassword, registerPassword2, onInputChange: onRegisterInputChange } = useForm( registerFormFields );


    const onLoginSubmit = ( event ) => {
        event.preventDefault();
        startLogin({ email: loginEmail, password: loginPassword });
    }

    const onRegisterSubmit = ( event ) => {
        event.preventDefault();
        if( registerPassword !== registerPassword2 ){
            Swal.fire('Error en registro', 'Las contraseñas deben de ser iguales', 'error');
            return;
        }
        startRegister({ name: registerName, email: registerEmail, password: registerPassword });
    }

    // *Mostrar error en caso de que exista
    useEffect(() =>{
        if( errorMessage !== undefined ){
            Swal.fire('Error en la autenticación', errorMessage, 'error');
        }
    }, [errorMessage])

    return (
        <div className="login-bg-gradient">
            <div className="container login-container d-flex align-items-center justify-content-center min-vh-100">
                <div className="row w-100" style={{maxWidth: '900px', margin: '0 auto'}}>
                    <div className="col-12 text-center mb-4">
                        <h2 className="fw-bold" style={{letterSpacing: 1}}>Calendar App</h2>
                    </div>
                    <div className="col-md-6 mb-4 mb-md-0">
                        <div className="login-form-1 h-100 d-flex flex-column justify-content-center">
                            <h3 className="mb-4">Ingreso</h3>
                            <form onSubmit={ onLoginSubmit } >
                                <div className="form-group mb-3">
                                    <input 
                                        type="text"
                                        className="form-control"
                                        placeholder="Correo"
                                        name='loginEmail'
                                        value={ loginEmail }
                                        onChange={ onLoginInputChange }
                                    />
                                </div>
                                <div className="form-group mb-3">
                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Contraseña"
                                        name='loginPassword'
                                        value={ loginPassword }
                                        onChange={ onLoginInputChange }
                                    />
                                </div>
                                <div className="d-grid gap-2">
                                    <input 
                                        type="submit"
                                        className="btnSubmit"
                                        value="Login" 
                                    />
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="login-form-2 h-100 d-flex flex-column justify-content-center">
                            <h3 className="mb-4">Registro</h3>
                            <form onSubmit={ onRegisterSubmit }>
                                <div className="form-group mb-3">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Nombre"
                                        name='registerName'
                                        value={ registerName }
                                        onChange={ onRegisterInputChange }
                                    />
                                </div>
                                <div className="form-group mb-3">
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Correo"
                                        name='registerEmail'
                                        value={ registerEmail }
                                        onChange={ onRegisterInputChange }
                                    />
                                </div>
                                <div className="form-group mb-3">
                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Contraseña" 
                                        name='registerPassword'
                                        value={ registerPassword }
                                        onChange={ onRegisterInputChange }
                                    />
                                </div>
                                <div className="form-group mb-3">
                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Repita la contraseña" 
                                        name='registerPassword2'
                                        value={ registerPassword2 }
                                        onChange={ onRegisterInputChange }
                                    />
                                </div>
                                <div className="d-grid gap-2">
                                    <input 
                                        type="submit" 
                                        className="btnSubmit" 
                                        value="Crear cuenta" />
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}