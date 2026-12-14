'use client'

import { useLoginPost } from '@/apis/auth'
import { useWardList } from '@/apis/ward'
import { useSnackBarNotification } from '@/hooks/useSnackBarNotification'
import { useTranslationsNext } from '@/i18n/use-translate-next'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded'
import {
  Box,
  Button,
  Card,
  CardContent,
  InputAdornment,
  Stack,
  Typography,
} from '@mui/material'
import { useParams, useRouter } from 'next/navigation'
import { useMemo } from 'react'
import type { ReactNode } from 'react'
import {
  FieldValues,
  FormContainer,
  SelectElement,
  TextFieldElement,
  useForm,
} from 'react-hook-form-mui'

type LoginFormData = {
  username: string
  password: string
  ward: string
}

const colors = {
  ink: '#182437',
  muted: '#9AA7A9',
  teal: '#128C7E',
  line: '#E3E8E7',
  card: '#F7F8F7',
}

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '10px',
    backgroundColor: '#FFFFFF',
    fontSize: 14,
    color: colors.ink,
    '& fieldset': { borderColor: colors.line },
    '&:hover fieldset': { borderColor: '#CBD5D3' },
    '&.Mui-focused fieldset': { borderColor: colors.teal, borderWidth: 1.5 },
  },
  '& .MuiOutlinedInput-input, & .MuiSelect-select': {
    padding: '13px 12px',
  },
  '& .MuiInputBase-input::placeholder': {
    color: colors.muted,
    opacity: 1,
  },
  '& .MuiFormHelperText-root': {
    marginLeft: 0,
    fontSize: 11.5,
  },
}

const adornmentSx = {
  color: '#A2AEB0',
  '& .MuiSvgIcon-root': { fontSize: 19 },
}

const linkSx = {
  minWidth: 0,
  px: 0.5,
  fontSize: 12.5,
  color: '#66777B',
  '&:hover': { color: colors.teal, backgroundColor: 'transparent' },
}

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string
  children: ReactNode
}) {
  return (
    <Typography
      component='label'
      htmlFor={htmlFor}
      sx={{
        display: 'block',
        mb: 0.75,
        fontSize: 13,
        fontWeight: 700,
        color: colors.ink,
      }}
    >
      {children}
    </Typography>
  )
}

function AmbulanceMark() {
  return (
    <Box
      component='svg'
      viewBox='0 0 48 48'
      sx={{ width: 60, height: 60 }}
      aria-hidden='true'
    >
      <g
        fill='none'
        stroke='currentColor'
        strokeWidth='2.6'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <rect x='5' y='13' width='26' height='19' rx='3' />
        <path d='M31 19h7l5 7v6H31' />
        <circle cx='14' cy='36' r='4' />
        <circle cx='35' cy='36' r='4' />
        <path d='M18 19v8M14 23h8' />
      </g>
    </Box>
  )
}

export default function LoginPage() {
  const t = useTranslationsNext('login')
  const { showSnackbar } = useSnackBarNotification()
  const { mutate: loginMutate, isLoading: loginIsLoading } = useLoginPost()
  const { locale } = useParams<{ locale: string }>()
  const router = useRouter()

  const { data: wardResponse } = useWardList()

  const wardOptions = useMemo(() => {
    if (wardResponse?.data && wardResponse.data.length > 0) {
      return wardResponse.data.map((ward) => ({
        id: ward.code,
        label: `${ward.code} - ${ward.name}`,
        name: ward.name,
      }))
    }

    return [
      {
        id: 'MICU3',
        label: 'MICU3 - หอผู้ป่วยวิกฤตอายุรกรรม 3 (MICU 3)',
        name: 'หอผู้ป่วยวิกฤตอายุรกรรม 3 (MICU3)',
      },
      {
        id: 'SICU',
        label: 'SICU - หอผู้ป่วยวิกฤตศัลยกรรม (SICU)',
        name: 'หอผู้ป่วยวิกฤตศัลยกรรม (SICU)',
      },
      {
        id: 'CCU',
        label: 'CCU - หอผู้ป่วยวิกฤตโรคหัวใจ (CCU)',
        name: 'หอผู้ป่วยวิกฤตโรคหัวใจ (CCU)',
      },
    ]
  }, [wardResponse])

  const form = useForm<LoginFormData>({
    defaultValues: {
      username: '',
      password: '',
      ward: 'MICU3',
    },
  })

  const selectedWardCode = form.watch('ward')
  const selectedWard = wardOptions.find((ward) => ward.id === selectedWardCode)
  const wardName = selectedWard ? selectedWard.name : ''

  const handleSubmit = async (data: FieldValues) => {
    const payload = {
      username: data.username,
      password: data.password,
      ward: data.ward,
    }

    try {
      await loginMutate(payload)
      showSnackbar('✅ เข้าสู่ระบบสำเร็จ', 'success')
      window.location.href = `/${locale}/dashboard`
    } catch (error: any) {
      showSnackbar(error.message || 'เข้าสู่ระบบไม่สำเร็จ', 'error')
      console.error('Login error:', error)
    }
  }

  return (
    <Box
      component='main'
      sx={{
        minHeight: '100dvh',
        display: 'grid',
        placeItems: 'center',
        px: 2,
        py: { xs: 4, sm: 4.5 },
        backgroundColor: '#070C16',
        backgroundImage: [
          'radial-gradient(42% 40% at 100% 0%, rgba(76, 90, 160, 0.30), transparent 70%)',
          'radial-gradient(58% 52% at 92% 100%, rgba(24, 158, 138, 0.26), transparent 68%)',
          'radial-gradient(48% 46% at 0% 100%, rgba(12, 64, 70, 0.45), transparent 72%)',
          'linear-gradient(150deg, #080C18 0%, #090F1E 50%, #081218 100%)',
        ].join(','),
      }}
    >
      <Card
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 430,
          borderRadius: '18px',
          bgcolor: colors.card,
          backgroundImage: 'none',
          boxShadow: '0 36px 80px -32px rgba(0, 0, 0, 0.72)',
        }}
      >
        <CardContent
          sx={{
            p: { xs: 3, sm: '34px 36px 30px' },
            '&:last-child': { pb: { xs: 3, sm: '30px' } },
          }}
        >
          <Stack sx={{ alignItems: 'center', textAlign: 'center' }}>
            <Box
              sx={{
                width: 112,
                height: 112,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                color: colors.teal,
                backgroundColor: '#FFFFFF',
                border: '4px solid #B9F1E7',
                boxShadow: '0 14px 30px -18px rgba(18, 140, 126, 0.65)',
              }}
            >
              <AmbulanceMark />
            </Box>

            <Typography
              component='h1'
              sx={{
                mt: 2.25,
                fontSize: { xs: 21, sm: 23 },
                fontWeight: 800,
                lineHeight: 1.35,
                letterSpacing: '-0.015em',
                color: colors.ink,
              }}
            >
              {t('systemTitle')}
            </Typography>

            <Typography
              sx={{ mt: 0.25, fontSize: 13.5, fontWeight: 700, color: colors.teal }}
            >
              {wardName}
            </Typography>

            <Typography sx={{ mt: 0.25, fontSize: 12, color: colors.muted }}>
              {t('hospital')}
            </Typography>
          </Stack>

          <FormContainer formContext={form} onSuccess={(data) => handleSubmit(data)}>
            <Stack spacing={2} sx={{ mt: 3.25 }}>
              <Box>
                <FieldLabel htmlFor='login-username'>{t('usernameLabel')}</FieldLabel>
                <TextFieldElement
                  name='username'
                  id='login-username'
                  placeholder={t('usernamePlaceholder')}
                  autoComplete='username'
                  fullWidth
                  required
                  disabled={loginIsLoading}
                  sx={fieldSx}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment
                          position='start'
                          sx={adornmentSx}
                        >
                          <PersonOutlineRoundedIcon />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Box>

              <Box>
                <FieldLabel htmlFor='login-password'>{t('passwordLabel')}</FieldLabel>
                <TextFieldElement
                  name='password'
                  id='login-password'
                  type='password'
                  placeholder={t('passwordPlaceholder')}
                  autoComplete='current-password'
                  fullWidth
                  required
                  disabled={loginIsLoading}
                  sx={fieldSx}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment
                          position='start'
                          sx={adornmentSx}
                        >
                          <LockOutlinedIcon />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Box>

              <Box>
                <FieldLabel htmlFor='login-ward'>{t('wardLabel')}</FieldLabel>
                <SelectElement
                  name='ward'
                  id='login-ward'
                  options={wardOptions}
                  fullWidth
                  required
                  disabled={loginIsLoading}
                  sx={fieldSx}
                  slotProps={{
                    select: {
                      startAdornment: (
                        <InputAdornment
                          position='start'
                          sx={adornmentSx}
                        >
                          <BadgeOutlinedIcon />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Box>

              <Button
                type='submit'
                fullWidth
                disabled={loginIsLoading}
                endIcon={
                  loginIsLoading ? null : (
                    <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                  )
                }
                sx={{
                  mt: 0.75,
                  py: 1.45,
                  borderRadius: '9px',
                  fontSize: 15.5,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  background: 'linear-gradient(98deg, #21A192 0%, #15849A 100%)',
                  boxShadow: '0 16px 28px -14px rgba(16, 132, 138, 0.8)',
                  '&:hover': {
                    background: 'linear-gradient(98deg, #1C9487 0%, #12798F 100%)',
                  },
                  '&:active': { transform: 'translateY(1px)' },
                }}
              >
                {loginIsLoading ? t('submitting') : t('submit')}
              </Button>
            </Stack>
          </FormContainer>

          <Stack direction='row' spacing={2.5} sx={{ mt: 1.25, justifyContent: 'center' }}>
            <Button
              size='small'
              variant='text'
              onClick={() => router.push(`/${locale}/register`)}
              sx={linkSx}
            >
              {t('menu.register')}
            </Button>
            <Button
              size='small'
              variant='text'
              onClick={() => router.push(`/${locale}/forgot-password`)}
              sx={linkSx}
            >
              {t('menu.forgotPassword')}
            </Button>
          </Stack>

          <Typography
            sx={{
              mt: 2.5,
              px: 1,
              textAlign: 'center',
              fontSize: 10.5,
              lineHeight: 1.6,
              color: '#A7B1B2',
            }}
          >
            {t('footer')}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  )
}
