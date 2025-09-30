
import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { LoginComponent } from './pages/login.component';
import { ProfileComponent } from './pages/profile.component';
import { FormComponent } from './pages/form/form.component';
import { AdminComponent } from './pages/admin.component';
import { AuthGuard } from './guards/auth.guard';
import { AuthChildGuard } from './guards/auth-child.guard';
import { FormDeactivateGuard } from './guards/form-deactivate.guard';
import { adminMatchGuard } from './guards/admin-match.guard';
import { logoutGuard } from './guards/logout-guard';

export const routes: Routes = [
	{ path: '', component: HomeComponent, 
        canActivate: [AuthGuard] 
    },
	{ path: 'login', component: LoginComponent, canMatch: [logoutGuard] },
	{
		path: 'profile',
		canActivateChild: [AuthChildGuard],
		children: [
			{ path: '', component: ProfileComponent }
		]
	},
	{
		path: 'form',
		component: FormComponent,
		canDeactivate: [FormDeactivateGuard]
	},
	{
		path: 'admin',
		component: AdminComponent,
		canMatch: [adminMatchGuard]
	}
];
