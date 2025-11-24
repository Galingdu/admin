import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ZardAvatarComponent } from '@shared/components/avatar/avatar.component';
import { ZardBreadcrumbModule } from '@shared/components/breadcrumb/breadcrumb.module';
import { ZardButtonComponent } from '@shared/components/button/button.component';
import { ZardDividerComponent } from '@shared/components/divider/divider.component';
import { LayoutModule } from '@shared/components/layout/layout.module';
import { ZardMenuModule } from '@shared/components/menu/menu.module';
import { ZardTooltipModule } from '@shared/components/tooltip/tooltip';


 
interface MenuItem {
  icon: string;
  label: string;
  submenu?: { label: string }[];
}
 
@Component({
  selector: 'z-demo-layout-collapsible',
  standalone: true,
  imports: [LayoutModule, ZardButtonComponent, ZardBreadcrumbModule, ZardMenuModule, ZardTooltipModule,
    ZardDividerComponent, ZardAvatarComponent, RouterOutlet],
  template: `
    <!-- border and rounded-md are just for the demo purpose -->
    <z-layout class="border rounded-md overflow-hidden min-h-screen">
      <z-sidebar [zWidth]="250" [zCollapsible]="true" [zCollapsed]="sidebarCollapsed()" [zCollapsedWidth]="70" (zCollapsedChange)="onCollapsedChange($event)" class="!p-0">
        <nav [class]="'flex flex-col h-full overflow-hidden ' + (sidebarCollapsed() ? 'gap-1 p-1 pt-4' : 'gap-4 p-4')">
          <z-sidebar-group>
            @if (!sidebarCollapsed()) {
              <z-sidebar-group-label>Main</z-sidebar-group-label>
            }
            @for (item of mainMenuItems; track item.label) {
              <button z-button zType="ghost" [class]="sidebarCollapsed() ? 'justify-center' : 'justify-start'" [zTooltip]="sidebarCollapsed() ? item.label : ''" zPosition="right">
                <i [class]="sidebarCollapsed() ? item.icon : item.icon + ' mr-2'"></i>
                @if (!sidebarCollapsed()) {
                  <span>{{ item.label }}</span>
                }
              </button>
            }
          </z-sidebar-group>
 
          <z-sidebar-group>
            @if (!sidebarCollapsed()) {
              <z-sidebar-group-label>Workspace</z-sidebar-group-label>
            }
            @for (item of workspaceMenuItems; track item.label) {
              @if (item.submenu) {
                <button
                  z-button
                  zType="ghost"
                  z-menu
                  [zMenuTriggerFor]="submenu"
                  zPlacement="rightTop"
                  [class]="sidebarCollapsed() ? 'justify-center' : 'justify-start'"
                  [zTooltip]="sidebarCollapsed() ? item.label : null"
                  zPosition="right"
                >
                  <i [class]="sidebarCollapsed() ? item.icon : item.icon + ' mr-2'"></i>
                  @if (!sidebarCollapsed()) {
                    <span class="flex-1 text-left">{{ item.label }}</span>
                    <i class="icon-chevron-right"></i>
                  }
                </button>
 
                <ng-template #submenu>
                  <div z-menu-content class="w-48">
                    @for (subitem of item.submenu; track subitem.label) {
                      <button z-menu-item>{{ subitem.label }}</button>
                    }
                  </div>
                </ng-template>
              } @else {
                <button
                  z-button
                  zType="ghost"
                  [class]="sidebarCollapsed() ? 'justify-center' : 'justify-start'"
                  [zTooltip]="sidebarCollapsed() ? item.label : ''"
                  zPosition="right"
                >
                  <i [class]="sidebarCollapsed() ? item.icon : item.icon + ' mr-2'"></i>
                  @if (!sidebarCollapsed()) {
                    <span>{{ item.label }}</span>
                  }
                </button>
              }
            }
          </z-sidebar-group>
 
          <div class="mt-auto">
            <div
              z-menu
              [zMenuTriggerFor]="userMenu"
              zPlacement="rightBottom"
              [class]="'flex items-center justify-center gap-2 cursor-pointer rounded-md hover:bg-accent ' + (sidebarCollapsed() ? 'p-0 m-2' : 'p-2')"
            >
              <z-avatar zSize="sm" [zImage]="avatar" />
 
              @if (!sidebarCollapsed()) {
                <div>
                  <span class="font-medium">zardui</span>
                  <div class="text-xs">test&#64;zardui.com</div>
                </div>
 
                <i class="icon-chevrons-up-down ml-auto"></i>
              }
            </div>
 
            <ng-template #userMenu>
              <div z-menu-content class="w-48">
                <button z-menu-item>
                  <i class="icon-user mr-2"></i>
                  Profile
                </button>
                <button z-menu-item>
                  <i class="icon-settings mr-2"></i>
                  Settings
                </button>
                <z-divider zSpacing="sm" />
                <button z-menu-item>
                  <i class="icon-log-out mr-2"></i>
                  Logout
                </button>
              </div>
            </ng-template>
          </div>
        </nav>
      </z-sidebar>
 
      <!-- min-h-[200px] is just for the demo purpose to have a minimum height -->
      <z-content class="">
        <div class="flex items-center bg-red-400">
          <button z-button zType="ghost" zSize="sm" class="-ml-2" (click)="toggleSidebar()">
           <i class="fa-solid fa-table-columns "></i>
          </button>
 
          <!-- <z-divider zOrientation="vertical" class="h-4 ml-2" />
 
          <z-breadcrumb class="bg-slate-300">
            <z-breadcrumb-list zWrap="wrap" zAlign="start">
              <z-breadcrumb-item>
                <z-breadcrumb-link zLink="/docs/components/layout">Home</z-breadcrumb-link>
              </z-breadcrumb-item>
              <z-breadcrumb-separator />
              <z-breadcrumb-item>
                <z-breadcrumb-link zLink="/docs/components/layout">Components</z-breadcrumb-link>
              </z-breadcrumb-item>
            </z-breadcrumb-list>
          </z-breadcrumb> -->
        </div>
 
        <div class="py-3">
          <!-- <z-skeleton class="h-80 w-full bg-red-500"></z-skeleton>
          <z-skeleton class="h-16 w-full bg-red-300"></z-skeleton> -->
          <router-outlet></router-outlet>
        </div>
      </z-content>
    </z-layout>
  `,
})
export class LayoutDemoSidebarComponent {
  sidebarCollapsed = signal(false);
 
  mainMenuItems: MenuItem[] = [
    { icon: 'fa-solid fa-house', label: 'Home' },
    { icon: 'fa-solid fa-inbox', label: 'Inbox' },
  ];
  workspaceMenuItems: MenuItem[] = [
    {
      icon: 'fa-solid fa-folder',
      label: 'Projects',
      submenu: [{ label: 'Design System' }, { label: 'Mobile App' }, { label: 'Website' }],
    },
    { icon: 'icon-calendar', label: 'Calendar' },
    { icon: 'icon-search', label: 'Search' },
  ];
 
  avatar = {
    fallback: 'ZA',
    url: '/images/avatar/imgs/avatar_image.jpg',
    alt: 'ZadUI',
  };
 
  toggleSidebar() {
    this.sidebarCollapsed.update(collapsed => !collapsed);
  }
 
  onCollapsedChange(collapsed: boolean) {
    this.sidebarCollapsed.set(collapsed);
  }
}
 