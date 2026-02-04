'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Edit2, Trash2, Download, AlertCircle, Clock, CheckCircle, TrendingDown, Pill, Search, LogOut, Globe, Moon, Sun } from 'lucide-react'

type Language = 'en' | 'fr'

const translations = {
  en: {
    appTitle: 'PharmStock',
    login: 'Login',
    signIn: 'Sign In',
    signInDesc: 'Sign in to manage your pharmacy inventory',
    emailAddress: 'Email Address',
    emailPlaceholder: 'pharmacy@example.com',
    welcome: 'Welcome',
    logout: 'Logout',
    totalMedicines: 'Total Medicines',
    inInventory: 'In inventory',
    lowStock: 'Low Stock Items',
    expiringItems: 'Expiring Soon',
    expiredItems: 'Expired Items',
    inventoryValue: 'Inventory Value',
    searchMedicine: 'Search by name or batch number...',
    addNewMedicine: 'Add New Medicine',
    edit: 'Edit',
    delete: 'Delete',
    export: 'Export',
    exportAll: 'Export All',
    exportLowStock: 'Export Low Stock',
    exportExpired: 'Export Expired',
    name: 'Medicine Name',
    category: 'Category',
    batch: 'Batch Number',
    quantity: 'Quantity',
    expiry: 'Expiry Date',
    supplier: 'Supplier',
    unitPrice: 'Unit Price (MAD)',
    minStock: 'Min Stock',
    status: 'Status',
    actions: 'Actions',
    ok: 'OK',
    low: 'Low',
    expiring: 'Expiring',
    expired: 'Expired',
    allCategories: 'All',
    allStatus: 'All Status',
    save: 'Save Medicine',
    cancel: 'Cancel',
    confirmDelete: 'Delete Medicine',
    confirmDeleteMsg: 'Are you sure you want to delete this medicine? This action cannot be undone.',
    deleteBtn: 'Delete',
    selectCategory: 'Select a category',
    minStockThreshold: 'Minimum Stock Threshold',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
  },
  fr: {
    appTitle: 'PharmStock',
    login: 'Connexion',
    signIn: 'Se Connecter',
    signInDesc: 'Connectez-vous pour gérer votre inventaire pharmaceutique',
    emailAddress: 'Adresse E-mail',
    emailPlaceholder: 'pharmacie@exemple.com',
    welcome: 'Bienvenue',
    logout: 'Déconnexion',
    totalMedicines: 'Médicaments Totaux',
    inInventory: 'En stock',
    lowStock: 'Stock Faible',
    expiringItems: 'Expiration Imminente',
    expiredItems: 'Médicaments Expirés',
    inventoryValue: 'Valeur de l\'Inventaire',
    searchMedicine: 'Rechercher par nom ou numéro de lot...',
    addNewMedicine: 'Ajouter Médicament',
    edit: 'Modifier',
    delete: 'Supprimer',
    export: 'Exporter',
    exportAll: 'Exporter Tous',
    exportLowStock: 'Exporter Stock Faible',
    exportExpired: 'Exporter Expirés',
    name: 'Nom du Médicament',
    category: 'Catégorie',
    batch: 'Numéro de Lot',
    quantity: 'Quantité',
    expiry: 'Date d\'Expiration',
    supplier: 'Fournisseur',
    unitPrice: 'Prix Unitaire (MAD)',
    minStock: 'Stock Min',
    status: 'Statut',
    actions: 'Actions',
    ok: 'OK',
    low: 'Faible',
    expiring: 'Expire',
    expired: 'Expiré',
    allCategories: 'Tous',
    allStatus: 'Tous les Statuts',
    save: 'Enregistrer',
    cancel: 'Annuler',
    confirmDelete: 'Supprimer le Médicament',
    confirmDeleteMsg: 'Êtes-vous sûr de vouloir supprimer ce médicament? Cette action ne peut pas être annulée.',
    deleteBtn: 'Supprimer',
    selectCategory: 'Sélectionner une catégorie',
    minStockThreshold: 'Seuil de Stock Minimum',
    darkMode: 'Mode Sombre',
    lightMode: 'Mode Clair',
  }
}

interface Medicine {
  id: string
  name: string
  category: string
  batchNumber: string
  quantity: number
  expiryDate: string
  supplier: string
  unitPrice: number
  minStock: number
  status: 'ok' | 'low' | 'expiring' | 'expired'
}

interface User {
  id: string
  name: string
  email: string
}

const MOCK_MEDICINES: Medicine[] = [
  { id: '1', name: 'Paracetamol 500mg', category: 'Analgesics', batchNumber: 'PCM001', quantity: 45, expiryDate: '2025-12-31', supplier: 'PharmaCorp', unitPrice: 2.50, minStock: 50, status: 'low' },
  { id: '2', name: 'Amoxicillin 500mg', category: 'Antibiotics', batchNumber: 'AMX002', quantity: 120, expiryDate: '2024-06-15', supplier: 'MediLabs', unitPrice: 5.00, minStock: 100, status: 'expiring' },
  { id: '3', name: 'Vitamin C 1000mg', category: 'Vitamins', batchNumber: 'VIT003', quantity: 200, expiryDate: '2026-08-20', supplier: 'WellnessPlus', unitPrice: 1.75, minStock: 150, status: 'ok' },
  { id: '4', name: 'Metformin 850mg', category: 'Diabetes', batchNumber: 'MET004', quantity: 30, expiryDate: '2023-03-10', supplier: 'CarePharma', unitPrice: 3.20, minStock: 100, status: 'expired' },
  { id: '5', name: 'Lisinopril 10mg', category: 'Hypertension', batchNumber: 'LIS005', quantity: 75, expiryDate: '2025-09-05', supplier: 'HeartCare', unitPrice: 4.50, minStock: 80, status: 'ok' },
  { id: '6', name: 'Omeprazole 20mg', category: 'Gastric', batchNumber: 'OMP006', quantity: 25, expiryDate: '2025-01-30', supplier: 'DigestWell', unitPrice: 2.00, minStock: 60, status: 'low' },
  { id: '7', name: 'Ibuprofen 400mg', category: 'Analgesics', batchNumber: 'IBU007', quantity: 300, expiryDate: '2025-11-15', supplier: 'PharmaCorp', unitPrice: 1.50, minStock: 200, status: 'ok' },
  { id: '8', name: 'Aspirin 100mg', category: 'Cardiovascular', batchNumber: 'ASP008', quantity: 15, expiryDate: '2025-02-20', supplier: 'MediLabs', unitPrice: 0.80, minStock: 100, status: 'low' },
]

const CATEGORIES = ['All', 'Analgesics', 'Antibiotics', 'Vitamins', 'Diabetes', 'Hypertension', 'Gastric', 'Cardiovascular']

export default function PharmacyStockManager() {
  const [user, setUser] = useState<User | null>(null)
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('all')
  const [minStockThreshold, setMinStockThreshold] = useState(50)
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [showLogin, setShowLogin] = useState(true)
  const [loginEmail, setLoginEmail] = useState('')
  const [language, setLanguage] = useState<Language>('en')
  const [isOnline, setIsOnline] = useState(true)
  const [isDark, setIsDark] = useState(false)

  const t = (key: keyof typeof translations.en) => translations[language][key as keyof typeof translations.en]

  const formatMAD = (price: number) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
      minimumFractionDigits: 2
    }).format(price)
  }

  // Dark Mode Management
  useEffect(() => {
    const savedTheme = localStorage.getItem('pharmstockTheme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const shouldBeDark = savedTheme ? savedTheme === 'dark' : prefersDark
    
    setIsDark(shouldBeDark)
    if (shouldBeDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  const toggleDarkMode = () => {
    setIsDark(!isDark)
    if (!isDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('pharmstockTheme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('pharmstockTheme', 'light')
    }
  }

  // Service Worker and Offline Detection
  useEffect(() => {
    // Register service worker
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .then((registration) => {
          console.log('[PharmStock] Service Worker registered:', registration)
        })
        .catch((error) => {
          console.log('[PharmStock] Service Worker registration failed:', error)
        })
    }

    // Monitor online/offline status
    setIsOnline(navigator.onLine)
    const handleOnline = () => {
      setIsOnline(true)
      localStorage.setItem('lastSync', Date.now().toString())
    }
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  useEffect(() => {
    const savedUser = localStorage.getItem('pharmacyUser')
    const savedMedicines = localStorage.getItem('pharmacyMedicines')
    
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setShowLogin(false)
    }
    
    if (savedMedicines) {
      setMedicines(JSON.parse(savedMedicines))
    } else {
      setMedicines(MOCK_MEDICINES)
      localStorage.setItem('pharmacyMedicines', JSON.stringify(MOCK_MEDICINES))
    }
  }, [])

  useEffect(() => {
    if (medicines.length > 0 && user) {
      localStorage.setItem('pharmacyMedicines', JSON.stringify(medicines))
    }
  }, [medicines, user])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (loginEmail.trim()) {
      const newUser = { id: Date.now().toString(), name: loginEmail.split('@')[0], email: loginEmail }
      setUser(newUser)
      localStorage.setItem('pharmacyUser', JSON.stringify(newUser))
      setShowLogin(false)
      setLoginEmail('')
    }
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('pharmacyUser')
    setShowLogin(true)
  }

  const updateMedicineStatus = (medicine: Medicine): Medicine['status'] => {
    const now = new Date()
    const expiry = new Date(medicine.expiryDate)
    const daysUntilExpiry = Math.floor((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

    if (daysUntilExpiry < 0) return 'expired'
    if (daysUntilExpiry < 30) return 'expiring'
    if (medicine.quantity < minStockThreshold) return 'low'
    return 'ok'
  }

  const updatedMedicines = useMemo(() => {
    return medicines.map(m => ({ ...m, status: updateMedicineStatus(m) }))
  }, [medicines, minStockThreshold])

  const filteredMedicines = useMemo(() => {
    return updatedMedicines.filter(medicine => {
      const matchesSearch = medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           medicine.batchNumber.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = categoryFilter === 'All' || medicine.category === categoryFilter
      const matchesStatus = statusFilter === 'all' || medicine.status === statusFilter

      return matchesSearch && matchesCategory && matchesStatus
    })
  }, [updatedMedicines, searchTerm, categoryFilter, statusFilter])

  const stats = useMemo(() => {
    return {
      total: updatedMedicines.length,
      lowStock: updatedMedicines.filter(m => m.status === 'low').length,
      expiringSoon: updatedMedicines.filter(m => m.status === 'expiring').length,
      expired: updatedMedicines.filter(m => m.status === 'expired').length,
      totalValue: updatedMedicines.reduce((sum, m) => sum + (m.quantity * m.unitPrice), 0)
    }
  }, [updatedMedicines])

  const handleAddMedicine = (formData: Partial<Medicine>) => {
    if (editingMedicine) {
      setMedicines(medicines.map(m => m.id === editingMedicine.id ? { ...editingMedicine, ...formData } as Medicine : m))
      setEditingMedicine(null)
    } else {
      const newMedicine: Medicine = {
        id: Date.now().toString(),
        name: formData.name || '',
        category: formData.category || '',
        batchNumber: formData.batchNumber || '',
        quantity: formData.quantity || 0,
        expiryDate: formData.expiryDate || '',
        supplier: formData.supplier || '',
        unitPrice: formData.unitPrice || 0,
        minStock: formData.minStock || 50,
        status: 'ok'
      }
      setMedicines([...medicines, newMedicine])
    }
    setIsAddDialogOpen(false)
  }

  const handleDeleteMedicine = (id: string) => {
    setMedicines(medicines.filter(m => m.id !== id))
  }

  const handleExport = (type: 'all' | 'low' | 'expired') => {
    let dataToExport = updatedMedicines
    if (type === 'low') dataToExport = updatedMedicines.filter(m => m.status === 'low')
    if (type === 'expired') dataToExport = updatedMedicines.filter(m => m.status === 'expired')

    const csv = [
      ['Name', 'Category', 'Batch Number', 'Quantity', 'Expiry Date', 'Supplier', 'Unit Price', 'Status'],
      ...dataToExport.map(m => [m.name, m.category, m.batchNumber, m.quantity, m.expiryDate, m.supplier, m.unitPrice, m.status])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `medicine-stock-${type}-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  if (showLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleDarkMode}
            title={isDark ? t('lightMode') : t('darkMode')}
            className="gap-2 bg-transparent"
          >
            {isDark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </Button>
          <Select value={language} onValueChange={(val) => setLanguage(val as Language)}>
            <SelectTrigger className="w-fit">
              <Globe className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="fr">Français</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Card className="w-full max-w-md shadow-lg border-border/50">
          <CardHeader className="space-y-2">
            <div className="flex items-center gap-2 text-2xl font-bold text-primary mb-2">
              <Pill className="w-8 h-8" />
              <span>{t('appTitle')}</span>
            </div>
            <CardTitle className="text-2xl">{t('login')}</CardTitle>
            <CardDescription>{t('signInDesc')}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">{t('emailAddress')}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={t('emailPlaceholder')}
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" size="lg" disabled={!loginEmail.trim()}>
                {t('signIn')}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-40">
        {!isOnline && (
          <div className="bg-orange-50 dark:bg-orange-950/20 border-b border-orange-200 dark:border-orange-800 px-4 py-2 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-orange-600 dark:text-orange-400" />
            <span className="text-sm text-orange-700 dark:text-orange-300">
              {language === 'fr' ? 'Mode hors ligne - Les données sont sauvegardées localement' : 'Offline mode - Data saved locally'}
            </span>
          </div>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Pill className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">{t('appTitle')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{t('welcome')}, {user?.name}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              title={isDark ? t('lightMode') : t('darkMode')}
              className="gap-2 bg-transparent"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">{isDark ? t('lightMode') : t('darkMode')}</span>
            </Button>
            <Select value={language} onValueChange={(val) => setLanguage(val as Language)}>
              <SelectTrigger className="w-fit">
                <Globe className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="fr">Français</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              {t('logout')}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <Card className="bg-card hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{t('totalMedicines')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.total}</div>
              <p className="text-xs text-muted-foreground mt-1">{t('inInventory')}</p>
            </CardContent>
          </Card>

          <Card className="bg-red-50 dark:bg-red-950/20 hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-red-700 dark:text-red-400 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" /> {t('lowStock')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-700 dark:text-red-300">{stats.lowStock}</div>
              <p className="text-xs text-red-600/70 dark:text-red-400/70 mt-1">{language === 'fr' ? 'Besoins de réapprovisionnement' : 'Needs reordering'}</p>
            </CardContent>
          </Card>

          <Card className="bg-orange-50 dark:bg-orange-950/20 hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-400 flex items-center gap-2">
                <Clock className="w-4 h-4" /> {t('expiringItems')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-700 dark:text-orange-300">{stats.expiringSoon}</div>
              <p className="text-xs text-orange-600/70 dark:text-orange-400/70 mt-1">{language === 'fr' ? 'Dans 30 jours' : 'Within 30 days'}</p>
            </CardContent>
          </Card>

          <Card className="bg-destructive/10 dark:bg-destructive/20 hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-destructive flex items-center gap-2">
                <AlertCircle className="w-4 h-4" /> {t('expiredItems')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-destructive">{stats.expired}</div>
              <p className="text-xs text-destructive/60 mt-1">{language === 'fr' ? 'Hors d\'usage' : 'Out of use'}</p>
            </CardContent>
          </Card>

          <Card className="bg-primary/10 dark:bg-primary/20 hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-primary">{t('inventoryValue')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{formatMAD(stats.totalValue)}</div>
              <p className="text-xs text-primary/60 mt-1">{language === 'fr' ? 'Coût de l\'inventaire' : 'Inventory cost'}</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{language === 'fr' ? 'Gestion des Médicaments' : 'Medicines Management'}</CardTitle>
            <CardDescription>{language === 'fr' ? 'Gérez votre inventaire pharmaceutique avec des alertes et un suivi en temps réel' : 'Manage your pharmaceutical inventory with real-time alerts and tracking'}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder={t('searchMedicine')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <MedicineDialog
                  medicine={editingMedicine}
                  onSave={handleAddMedicine}
                  onOpenChange={(open) => {
                    setIsAddDialogOpen(open)
                    if (!open) setEditingMedicine(null)
                  }}
                  isOpen={isAddDialogOpen}
                  t={t}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder={t('selectCategory')} />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat === 'All' ? t('allCategories') : cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder={t('allStatus')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t('allStatus')}</SelectItem>
                    <SelectItem value="ok">{t('ok')}</SelectItem>
                    <SelectItem value="low">{t('low')}</SelectItem>
                    <SelectItem value="expiring">{t('expiring')}</SelectItem>
                    <SelectItem value="expired">{t('expired')}</SelectItem>
                  </SelectContent>
                </Select>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">{t('minStockThreshold')}</label>
                  <Input
                    type="number"
                    min="10"
                    max="500"
                    value={minStockThreshold}
                    onChange={(e) => setMinStockThreshold(parseInt(e.target.value) || 50)}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medicines Table */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{language === 'fr' ? 'Tableau d\'Inventaire' : 'Inventory Table'}</span>
              <span className="text-sm font-normal text-muted-foreground">{filteredMedicines.length} {language === 'fr' ? 'articles' : 'items'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              {filteredMedicines.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">{language === 'fr' ? 'Aucun médicament trouvé correspondant à vos filtres.' : 'No medicines found matching your filters.'}</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead>{t('name')}</TableHead>
                      <TableHead className="hidden md:table-cell">{t('category')}</TableHead>
                      <TableHead className="hidden lg:table-cell">{t('batch')}</TableHead>
                      <TableHead>{t('quantity')}</TableHead>
                      <TableHead className="hidden sm:table-cell">{t('expiry')}</TableHead>
                      <TableHead className="hidden lg:table-cell">{t('supplier')}</TableHead>
                      <TableHead className="text-right">{t('unitPrice')}</TableHead>
                      <TableHead className="text-center">{t('status')}</TableHead>
                      <TableHead className="text-right">{t('actions')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMedicines.map(medicine => (
                      <TableRow key={medicine.id} className="hover:bg-muted/50 transition-colors">
                        <TableCell className="font-medium">{medicine.name}</TableCell>
                        <TableCell className="hidden md:table-cell text-sm">{medicine.category}</TableCell>
                        <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{medicine.batchNumber}</TableCell>
                        <TableCell>
                          <span className={`font-semibold ${medicine.status === 'low' || medicine.status === 'expired' ? 'text-red-600 dark:text-red-400' : ''}`}>
                            {medicine.quantity}
                          </span>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell text-sm">{medicine.expiryDate}</TableCell>
                        <TableCell className="hidden lg:table-cell text-sm">{medicine.supplier}</TableCell>
                        <TableCell className="text-right">{formatMAD(medicine.unitPrice)}</TableCell>
                        <TableCell className="text-center">
                          <StatusBadge status={medicine.status} t={t} />
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setEditingMedicine(medicine)
                                setIsAddDialogOpen(true)
                              }}
                              className="h-8 w-8 p-0"
                              title={t('edit')}
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive hover:text-destructive" title={t('delete')}>
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>{t('confirmDelete')}</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    {t('confirmDeleteMsg')} ({medicine.name})
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <div className="flex gap-2 justify-end">
                                  <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDeleteMedicine(medicine.id)} className="bg-destructive hover:bg-destructive/90">
                                    {t('deleteBtn')}
                                  </AlertDialogAction>
                                </div>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Reports Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5" /> {language === 'fr' ? 'Générer des Rapports' : 'Generate Reports'}
            </CardTitle>
            <CardDescription>{language === 'fr' ? 'Exporter les données d\'inventaire pour analyse et documentation' : 'Export inventory data for analysis and records'}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Button onClick={() => handleExport('all')} variant="outline" className="h-20 flex flex-col items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                <span className="text-sm">{t('exportAll')}</span>
              </Button>
              <Button onClick={() => handleExport('low')} variant="outline" className="h-20 flex flex-col items-center justify-center gap-2">
                <TrendingDown className="w-5 h-5 text-red-600 dark:text-red-400" />
                <span className="text-sm">{t('exportLowStock')}</span>
              </Button>
              <Button onClick={() => handleExport('expired')} variant="outline" className="h-20 flex flex-col items-center justify-center gap-2">
                <AlertCircle className="w-5 h-5 text-destructive" />
                <span className="text-sm">{t('exportExpired')}</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

function StatusBadge({ status, t }: { status: Medicine['status']; t?: (key: keyof typeof translations.en) => string }) {
  const getLabel = (status: Medicine['status']) => {
    if (!t) return status === 'ok' ? 'OK' : status === 'low' ? 'Low Stock' : status === 'expiring' ? 'Expiring' : 'Expired'
    return status === 'ok' ? t('ok') : status === 'low' ? t('low') : status === 'expiring' ? t('expiring') : t('expired')
  }

  const statusConfig = {
    ok: { bg: 'bg-green-100 dark:bg-green-950/30', text: 'text-green-700 dark:text-green-400', icon: CheckCircle },
    low: { bg: 'bg-red-100 dark:bg-red-950/30', text: 'text-red-700 dark:text-red-400', icon: AlertCircle },
    expiring: { bg: 'bg-orange-100 dark:bg-orange-950/30', text: 'text-orange-700 dark:text-orange-400', icon: Clock },
    expired: { bg: 'bg-destructive/10 dark:bg-destructive/20', text: 'text-destructive', icon: AlertCircle }
  }

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Badge className={`${config.bg} ${config.text} border-0 gap-1`}>
      <Icon className="w-3 h-3" />
      {getLabel(status)}
    </Badge>
  )
}

function MedicineDialog({ medicine, onSave, onOpenChange, isOpen, t }: { medicine: Medicine | null; onSave: (data: Partial<Medicine>) => void; onOpenChange: (open: boolean) => void; isOpen: boolean; t?: (key: keyof typeof translations.en) => string }) {
  const [formData, setFormData] = React.useState<Partial<Medicine>>({})
  const lang = React.useContext(LanguageContext) || 'en'

  const getLabel = (key: string) => {
    if (!t) return key
    const keyMap: Record<string, keyof typeof translations.en> = {
      'Medicine Name': 'name',
      'Category': 'category',
      'Batch Number': 'batch',
      'Quantity': 'quantity',
      'Expiry Date': 'expiry',
      'Supplier': 'supplier',
      'Unit Price (MAD)': 'unitPrice',
      'Min Stock Level': 'minStock'
    }
    return t(keyMap[key] || 'name')
  }

  React.useEffect(() => {
    if (medicine) {
      setFormData(medicine)
    } else {
      setFormData({})
    }
  }, [medicine, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.quantity !== undefined && formData.expiryDate) {
      onSave(formData)
      setFormData({})
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          {t ? t('addNewMedicine') : 'Add Medicine'}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{medicine ? (t ? t('edit') : 'Edit Medicine') : (t ? t('addNewMedicine') : 'Add New Medicine')}</DialogTitle>
          <DialogDescription>{medicine ? (lang === 'fr' ? 'Mettre à jour les détails du médicament' : 'Update medicine details') : (lang === 'fr' ? 'Ajouter un nouveau médicament à votre inventaire' : 'Add a new medicine to your inventory')}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">{t ? t('name') : 'Medicine Name'} *</Label>
              <Input id="name" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder={lang === 'fr' ? 'ex., Paracétamol 500mg' : 'e.g., Paracetamol 500mg'} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">{t ? t('category') : 'Category'} *</Label>
              <Input id="category" value={formData.category || ''} onChange={(e) => setFormData({ ...formData, category: e.target.value })} placeholder={lang === 'fr' ? 'ex., Analgésiques' : 'e.g., Analgesics'} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="batch">{t ? t('batch') : 'Batch Number'} *</Label>
              <Input id="batch" value={formData.batchNumber || ''} onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value })} placeholder="e.g., PCM001" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">{t ? t('quantity') : 'Quantity'} *</Label>
              <Input id="quantity" type="number" min="0" value={formData.quantity || ''} onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expiry">{t ? t('expiry') : 'Expiry Date'} *</Label>
              <Input id="expiry" type="date" value={formData.expiryDate || ''} onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="supplier">{t ? t('supplier') : 'Supplier'} *</Label>
              <Input id="supplier" value={formData.supplier || ''} onChange={(e) => setFormData({ ...formData, supplier: e.target.value })} placeholder="e.g., PharmaCorp" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">{t ? t('unitPrice') : 'Unit Price (MAD)'} *</Label>
              <Input id="price" type="number" min="0" step="0.01" value={formData.unitPrice || ''} onChange={(e) => setFormData({ ...formData, unitPrice: parseFloat(e.target.value) })} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="minstock">{t ? t('minStock') : 'Min Stock Level'}</Label>
              <Input id="minstock" type="number" min="0" value={formData.minStock || 50} onChange={(e) => setFormData({ ...formData, minStock: parseInt(e.target.value) })} />
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t ? t('cancel') : 'Cancel'}
            </Button>
            <Button type="submit">
              {t ? t('save') : (medicine ? 'Update Medicine' : 'Add Medicine')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

const LanguageContext = React.createContext<Language | null>(null)
