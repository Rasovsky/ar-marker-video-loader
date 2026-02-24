import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'marker-detection',
    loadChildren: () => import('./marker-detection/marker-detection.module').then( m => m.MarkerDetectionPageModule)
  },
  {
    path: '',
    redirectTo: 'marker-detection',
    pathMatch: 'full'
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
